#!/usr/bin/env bash
# ==============================================================================
# Azure Deployment Automation Script for Accepting API & Angular UI
# ==============================================================================

set -e

RESOURCE_GROUP="rg_cvmatch"
LOCATION="southeastasia"
ACR_NAME="cvmatchacr"
ACA_ENV="env-cvmatch"
BUILD_TAG="release-$(date +%Y%m%d%H%M%S)"

retry_cmd() {
  local retries=3
  local count=0
  until "$@"; do
    exit_code=$?
    count=$((count + 1))
    if [ $count -lt $retries ]; then
      echo "⚠️ Command failed (exit code $exit_code). Retrying ($count/$retries) in 5s..."
      sleep 5
    else
      echo "❌ Command failed after $retries attempts."
      return $exit_code
    fi
  done
}

echo "=================================================="
echo "🚀 Deploying Accepting API & Angular UI to Azure"
echo "Build Tag: $BUILD_TAG"
echo "=================================================="

# 1. Login & Subscription Verification
echo "[1/6] Checking Azure Login Status..."
retry_cmd az account show > /dev/null 2>&1 || az login

# Load environment variables from cv_match_api/.env if present
if [ -f "cv_match_api/.env" ]; then
  source cv_match_api/.env
fi

# 2. Resource Group
echo "[2/6] Ensuring Resource Group '$RESOURCE_GROUP' in '$LOCATION'..."
retry_cmd az group create --name "$RESOURCE_GROUP" --location "$LOCATION" --output table

# 3. Azure Container Registry (ACR)
echo "[3/6] Ensuring Azure Container Registry '$ACR_NAME'..."
az acr create --resource-group "$RESOURCE_GROUP" --name "$ACR_NAME" --sku Basic --admin-enabled true --output table || true

ACR_LOGIN_SERVER=$(retry_cmd az acr show --name "$ACR_NAME" --query loginServer --output tsv)
ACR_PASSWORD=$(retry_cmd az acr credential show --name "$ACR_NAME" --query "passwords[0].value" --output tsv)

# 4. Build & Push Docker Images to ACR
echo "[4/6] Building and pushing Docker images to ACR ($ACR_LOGIN_SERVER)..."
echo "Building cvmatch-api ($BUILD_TAG)..."
az acr build --registry "$ACR_NAME" --image cvmatch-api:$BUILD_TAG --image cvmatch-api:latest cv_match_api --output table

echo "Building cvmatch-portal ($BUILD_TAG)..."
az acr build --registry "$ACR_NAME" --image cvmatch-portal:$BUILD_TAG --image cvmatch-portal:latest cv_match_portal --output table

# 5. Azure Container Apps Environment
echo "[5/6] Ensuring Azure Container Apps Environment '$ACA_ENV'..."
az containerapp env create \
  --name "$ACA_ENV" \
  --resource-group "$RESOURCE_GROUP" \
  --location "$LOCATION" \
  --output table || true

# 6. Deploy Container Apps
echo "[6/6] Deploying Microservices to Azure Container Apps..."

MIN_REPLICAS="${MIN_REPLICAS:-1}"
MAX_REPLICAS="${MAX_REPLICAS:-1}"
echo "Scale Configuration: min-replicas=$MIN_REPLICAS, max-replicas=$MAX_REPLICAS"

# A. Deploy / Update Angular UI
if az containerapp show --name angular-ui --resource-group "$RESOURCE_GROUP" > /dev/null 2>&1; then
  echo "Updating existing Angular UI Container App with image $ACR_LOGIN_SERVER/cvmatch-portal:$BUILD_TAG..."
  az containerapp update \
    --name angular-ui \
    --resource-group "$RESOURCE_GROUP" \
    --image "$ACR_LOGIN_SERVER/cvmatch-portal:$BUILD_TAG" \
    --min-replicas "$MIN_REPLICAS" \
    --max-replicas "$MAX_REPLICAS" \
    --output table
else
  echo "Creating Angular UI Container App..."
  az containerapp create \
    --name angular-ui \
    --resource-group "$RESOURCE_GROUP" \
    --environment "$ACA_ENV" \
    --image "$ACR_LOGIN_SERVER/cvmatch-portal:$BUILD_TAG" \
    --registry-server "$ACR_LOGIN_SERVER" \
    --registry-username "$ACR_NAME" \
    --registry-password "$ACR_PASSWORD" \
    --target-port 80 \
    --ingress external \
    --cpu 0.5 --memory 1.0Gi \
    --min-replicas "$MIN_REPLICAS" \
    --max-replicas "$MAX_REPLICAS" \
    --output table
fi

UI_FQDN=$(az containerapp show --name angular-ui --resource-group "$RESOURCE_GROUP" --query "properties.configuration.ingress.fqdn" --output tsv)
LIVE_FRONTEND_URL="https://$UI_FQDN"
echo "🌐 Angular UI Live FQDN: $LIVE_FRONTEND_URL"

# B. Deploy / Update Accepting API
API_ENV_VARS=(
  "FRONTEND_URL=${LIVE_FRONTEND_URL:-https://magicmatch.my}"
  "PORTAL_URL=${PORTAL_URL:-https://magicmatch.my}"
  "BACKEND_URL=${BACKEND_URL:-https://accepting-api.blackrock-850e2607.southeastasia.azurecontainerapps.io}"
  "PAYREXX_INSTANCE_NAME=${PAYREXX_INSTANCE_NAME:-magicmatchone}"
  "PAYREXX_API_KEY=${PAYREXX_API_KEY:-tl5qg0WJKXMhst9TuaLAitwM6GtRXk}"
  "PAYREXX_BASE_URL=${PAYREXX_BASE_URL:-https://api.payrexx.com/v1.0}"
  "SMTP_HOST=${SMTP_HOST:-smtp.hostinger.com}"
  "SMTP_PORT=${SMTP_PORT:-465}"
  "SMTP_USER=${SMTP_USER:-magicmatch@mailswissedv.ch}"
  "SMTP_PASSWORD=${SMTP_PASSWORD:-Zxm75PUADCa\$CzW}"
  "SMTP_FROM_EMAIL=${SMTP_FROM_EMAIL:-magicmatch@mailswissedv.ch}"
  "SMTP_FROM_NAME=${SMTP_FROM_NAME:-Magic Match}"
  "SMTP_USE_SSL=${SMTP_USE_SSL:-True}"
  "SERVICEBUS_CONNECTION_STRING=$SERVICEBUS_CONNECTION_STRING"
  "COSMOS_CONNECTION_STRING=$COSMOS_CONNECTION_STRING"
  "BLOB_CONNECTION_STRING=$BLOB_CONNECTION_STRING"
  "SIGNALR_CONNECTION_STRING=$SIGNALR_CONNECTION_STRING"
  "GOOGLE_API_KEY=$GOOGLE_API_KEY"
  "GEMINI_API_KEY=$GEMINI_API_KEY"
  "JWT_SECRET=${JWT_SECRET:-super-secret-jwt-token-key-change-in-production}"
  "JWT_EXP_MINUTES=${JWT_EXP_MINUTES:-10080}"
  "GOOGLE_CLIENT_ID_CANDIDATE=${GOOGLE_CLIENT_ID_CANDIDATE:-815503456637-a2kj8lehbf8j5tmkdrkfce9a9h41ajjf.apps.googleusercontent.com}"
  "GOOGLE_CLIENT_ID_RECRUITER=${GOOGLE_CLIENT_ID_RECRUITER:-815503456637-0fkf778rbkvtu6mkmgk1gkfn1ptjqhjg.apps.googleusercontent.com}"
  "GOOGLE_CLIENT_ID_MANAGEMENT=${GOOGLE_CLIENT_ID_MANAGEMENT:-815503456637-knjbplcvv6jvv278efov1rdthat1aqs6.apps.googleusercontent.com}"
)

if az containerapp show --name accepting-api --resource-group "$RESOURCE_GROUP" > /dev/null 2>&1; then
  echo "Updating existing Accepting API Container App with image $ACR_LOGIN_SERVER/cvmatch-api:$BUILD_TAG..."
  az containerapp update \
    --name accepting-api \
    --resource-group "$RESOURCE_GROUP" \
    --image "$ACR_LOGIN_SERVER/cvmatch-api:$BUILD_TAG" \
    --min-replicas "$MIN_REPLICAS" \
    --max-replicas "$MAX_REPLICAS" \
    --set-env-vars "${API_ENV_VARS[@]}" \
    --output table
else
  echo "Creating Accepting API Container App..."
  az containerapp create \
    --name accepting-api \
    --resource-group "$RESOURCE_GROUP" \
    --environment "$ACA_ENV" \
    --image "$ACR_LOGIN_SERVER/cvmatch-api:$BUILD_TAG" \
    --registry-server "$ACR_LOGIN_SERVER" \
    --registry-username "$ACR_NAME" \
    --registry-password "$ACR_PASSWORD" \
    --target-port 8080 \
    --ingress external \
    --cpu 0.5 --memory 1.0Gi \
    --min-replicas "$MIN_REPLICAS" \
    --max-replicas "$MAX_REPLICAS" \
    --env-vars "${API_ENV_VARS[@]}" \
    --output table
fi

API_FQDN=$(az containerapp show --name accepting-api --resource-group "$RESOURCE_GROUP" --query "properties.configuration.ingress.fqdn" --output tsv)
LIVE_API_URL="https://$API_FQDN"
echo "🚀 Accepting API Live FQDN: $LIVE_API_URL"

echo "=================================================="
echo "🎉 Deployment Complete!"
echo "🌐 Angular UI Live URL: $LIVE_FRONTEND_URL"
echo "🚀 API Live URL:        $LIVE_API_URL"
echo "=================================================="

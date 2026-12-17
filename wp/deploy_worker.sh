#!/usr/bin/env bash
# ==============================================================================
# Dedicated Azure Deployment Script for Standalone AI Worker
# ==============================================================================

set -e

RESOURCE_GROUP="rg-fastapi-ml"
ACR_NAME="fastapimlacr"
CONTAINER_APP_NAME="ai-worker"

echo "=================================================="
echo "🚀 Deploying Standalone AI Worker to Azure"
echo "=================================================="

# 1. Load environment variables if present
if [ -f "fast_api_ml/.env" ]; then
  source fast_api_ml/.env
fi

TAG="v$(date +%s)"
IMAGE_TAG="fastapi2-worker:${TAG}"

# 2. Build worker container image in Azure ACR (Fast cloud build)
echo "[1/3] Building AI Worker container image in Azure ACR with tag '${TAG}'..."
az acr build \
  --registry "$ACR_NAME" \
  --image "$IMAGE_TAG" \
  --file ./fast_api_ml/Dockerfile.worker \
  ./fast_api_ml

# 3. Fetch ACR Login Credentials
echo "[2/3] Retrieving ACR credentials..."
ACR_LOGIN_SERVER=$(az acr show --name "$ACR_NAME" --query loginServer --output tsv)
ACR_PASSWORD=$(az acr credential show --name "$ACR_NAME" --query "passwords[0].value" --output tsv)

# 4. Update Azure Container App to deploy new revision
echo "[3/3] Deploying new revision to Azure Container App '$CONTAINER_APP_NAME'..."
az containerapp update \
  --name "$CONTAINER_APP_NAME" \
  --resource-group "$RESOURCE_GROUP" \
  --image "$ACR_LOGIN_SERVER/$IMAGE_TAG" \
  --output table

echo "=================================================="
echo "✅ AI Worker deployed successfully to Azure!"
echo "=================================================="

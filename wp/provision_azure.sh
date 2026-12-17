#!/usr/bin/env bash
set -e

# ==============================================================================
# Azure Cloud Infrastructure Provisioning Script for Async AI Inference Pipeline
# ==============================================================================

RESOURCE_GROUP="rg-fastapi-ml"
LOCATION="westeurope"
ACR_NAME="fastapimlacr$RANDOM"
SERVICEBUS_NAME="fastapi-ml-sb-$RANDOM"
COSMOS_NAME="fastapi-ml-cosmos-$RANDOM"
STORAGE_NAME="fastapimlstore$RANDOM"
SIGNALR_NAME="fastapi-ml-signalr-$RANDOM"
CONTAINERAPP_ENV="fastapi-ml-env"

echo "========================================="
echo "Starting Azure Cloud Provisioning..."
echo "========================================="

# 1. Create Resource Group
echo "[1/8] Creating Resource Group '${RESOURCE_GROUP}' in ${LOCATION}..."
az group create --name "${RESOURCE_GROUP}" --location "${LOCATION}" --output table

# 2. Create Azure Container Registry (ACR)
echo "[2/8] Creating Azure Container Registry '${ACR_NAME}'..."
az acr create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${ACR_NAME}" \
  --sku Basic \
  --admin-enabled true \
  --output table

ACR_PASSWORD=$(az acr credential show --name "${ACR_NAME}" --query "passwords[0].value" -o tsv)

# 3. Create Azure Service Bus
echo "[3/8] Creating Azure Service Bus Namespace '${SERVICEBUS_NAME}'..."
az servicebus namespace create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${SERVICEBUS_NAME}" \
  --sku Standard \
  --location "${LOCATION}" \
  --output table

echo "Creating Queue 'ai-jobs'..."
az servicebus queue create \
  --resource-group "${RESOURCE_GROUP}" \
  --namespace-name "${SERVICEBUS_NAME}" \
  --name ai-jobs \
  --lock-duration PT5M \
  --max-delivery-count 3 \
  --default-message-time-to-live P14D \
  --enable-dead-lettering-on-message-expiration true \
  --duplicate-detection-history-time-window PT10M \
  --output table

SB_CONN_STR=$(az servicebus namespace authorization-rule keys list \
  --resource-group "${RESOURCE_GROUP}" \
  --namespace-name "${SERVICEBUS_NAME}" \
  --name RootManageSharedAccessKey \
  --query primaryConnectionString -o tsv)

# 4. Create Azure Cosmos DB (Serverless)
echo "[4/8] Creating Azure Cosmos DB Account '${COSMOS_NAME}'..."
az cosmosdb create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${COSMOS_NAME}" \
  --kind GlobalDocumentDB \
  --capabilities EnableServerless \
  --default-consistency-level Session \
  --locations regionName="${LOCATION}" \
  --output table

echo "Creating Database 'fastapi-ml' & Container 'jobs'..."
az cosmosdb sql database create \
  --resource-group "${RESOURCE_GROUP}" \
  --account-name "${COSMOS_NAME}" \
  --name fastapi-ml \
  --output table

az cosmosdb sql container create \
  --resource-group "${RESOURCE_GROUP}" \
  --account-name "${COSMOS_NAME}" \
  --database-name fastapi-ml \
  --name jobs \
  --partition-key-path /userId \
  --default-ttl 604800 \
  --output table

COSMOS_CONN_STR=$(az cosmosdb keys list \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${COSMOS_NAME}" \
  --type connection-strings \
  --query "connectionStrings[0].connectionString" -o tsv)

# 5. Create Azure Blob Storage
echo "[5/8] Creating Azure Storage Account '${STORAGE_NAME}'..."
az storage account create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${STORAGE_NAME}" \
  --sku Standard_LRS \
  --location "${LOCATION}" \
  --kind StorageV2 \
  --output table

STORAGE_CONN_STR=$(az storage account show-connection-string \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${STORAGE_NAME}" \
  --query connectionString -o tsv)

az storage container create \
  --account-name "${STORAGE_NAME}" \
  --name job-uploads \
  --connection-string "${STORAGE_CONN_STR}" \
  --output table

# 6. Create Azure SignalR Service
echo "[6/8] Creating Azure SignalR Service '${SIGNALR_NAME}'..."
az signalr create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${SIGNALR_NAME}" \
  --sku Free_F1 \
  --service-mode Serverless \
  --location "${LOCATION}" \
  --output table

SIGNALR_CONN_STR=$(az signalr key list \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${SIGNALR_NAME}" \
  --query primaryConnectionString -o tsv)

# 7. Create Container Apps Environment
echo "[7/8] Creating Container Apps Environment '${CONTAINERAPP_ENV}'..."
az containerapp env create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${CONTAINERAPP_ENV}" \
  --location "${LOCATION}" \
  --output table

# 8. Output Connection Strings & Update .env
echo "[8/8] Provisioning Complete! Connection Details:"
echo "-------------------------------------------------"
echo "SERVICEBUS_CONNECTION_STRING=\"${SB_CONN_STR}\""
echo "COSMOS_CONNECTION_STRING=\"${COSMOS_CONN_STR}\""
echo "BLOB_CONNECTION_STRING=\"${STORAGE_CONN_STR}\""
echo "SIGNALR_CONNECTION_STRING=\"${SIGNALR_CONN_STR}\""
echo "-------------------------------------------------"

# Write connection strings to local fast_api_ml/.env
cat <<EOF > fast_api_ml/.env
SERVICEBUS_CONNECTION_STRING=${SB_CONN_STR}
COSMOS_CONNECTION_STRING=${COSMOS_CONN_STR}
BLOB_CONNECTION_STRING=${STORAGE_CONN_STR}
SIGNALR_CONNECTION_STRING=${SIGNALR_CONN_STR}
EOF

echo "Saved Azure connection strings to fast_api_ml/.env"
echo "All Azure Cloud Resources successfully provisioned!"

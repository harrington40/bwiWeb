#!/bin/bash

# Deployment script for transtechologies.com
# Server: dev148@109.123.243.148

SERVER_USER="dev148"
SERVER_IP="109.123.243.148"
SERVER_PATH="/home/dev148/transtechologies"
APP_NAME="transtechologies"
PORT=3002

echo "🚀 Deploying $APP_NAME to $SERVER_IP..."

# Create deployment archive (excluding unnecessary files)
echo "📦 Creating deployment archive..."
tar -czf deploy.tar.gz \
  --exclude='node_modules' \
  --exclude='.next/cache' \
  --exclude='.git' \
  --exclude='deploy.tar.gz' \
  --exclude='.env.local' \
  --exclude='public/uploads/safe/*' \
  --exclude='public/uploads/quarantine/*' \
  .

# Upload files to server
echo "📤 Uploading files to server..."
scp deploy.tar.gz $SERVER_USER@$SERVER_IP:/tmp/

# Execute deployment commands on server
echo "🔧 Setting up application on server..."
ssh $SERVER_USER@$SERVER_IP << 'ENDSSH'
  cd ~
  
  # Create directory if it doesn't exist
  mkdir -p transtechologies
  
  # Extract files
  cd transtechologies
  tar -xzf /tmp/deploy.tar.gz
  rm /tmp/deploy.tar.gz
  
  # Install dependencies
  echo "📥 Installing dependencies..."
  npm ci --production=false
  
  # Build the application
  echo "🔨 Building application..."
  npm run build
  
  # Install PM2 if not installed
  if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
  fi
  
  # Restart only the transtechologies process (safe for shared server)
  echo "🔄 Restarting transtechologies process only..."
  if pm2 list | grep -q "transtechologies"; then
    pm2 restart transtechologies
  else
    pm2 start ecosystem.config.js
  fi
  pm2 save
  
  echo "✅ Application deployed successfully!"
  pm2 status
ENDSSH

# Clean up local deployment archive
rm deploy.tar.gz

echo ""
echo "✅ Deployment complete!"
echo "📋 Next steps:"
echo "   1. Configure nginx for transtechologies.com"
echo "   2. Test the application at http://109.123.243.148:3002"
echo ""

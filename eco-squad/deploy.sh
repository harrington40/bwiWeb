#!/bin/bash

# ============================================
# CardioMobile Pro - Deployment Script
# ============================================
# Deploys to: app.transtechnologies.com
# Server: dev148@109.123.243.148
# ============================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
REMOTE_USER="dev148"
REMOTE_HOST="109.123.243.148"
REMOTE_PORT="3006"
REMOTE_PATH="/var/www/app.transtechnologies.com/cardiomobile-pro"
LOCAL_PATH="$(pwd)"
BACKUP_DIR="/tmp/cardiomobile-backups"

# Functions
print_header() {
    echo -e "${BLUE}" >&2
    echo "============================================" >&2
    echo "  CardioMobile Pro - Deployment Script" >&2
    echo "============================================" >&2
    echo -e "${NC}" >&2
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}" >&2
}

print_error() {
    echo -e "${RED}❌ $1${NC}" >&2
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}" >&2
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}" >&2
}

# Check if SSH access is available
check_ssh() {
    print_info "Checking SSH connection to server..."
    if ssh -p $REMOTE_PORT -o ConnectTimeout=5 -o BatchMode=yes $REMOTE_USER@$REMOTE_HOST exit 2>/dev/null; then
        print_success "SSH connection verified"
        return 0
    else
        print_error "Cannot connect to $REMOTE_USER@$REMOTE_HOST"
        print_warning "Please ensure you have SSH access configured"
        print_info "Try: ssh -p $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST"
        return 1
    fi
}

# Create backup
create_backup() {
    print_info "Creating backup..."
    mkdir -p $BACKUP_DIR
    BACKUP_FILE="$BACKUP_DIR/cardiomobile-pro-$(date +%Y%m%d-%H%M%S).tar.gz"
    
    # Create local backup
    tar -czf $BACKUP_FILE \
        --exclude='node_modules' \
        --exclude='.git' \
        --exclude='*.log' \
        *.html css/ js/ package.json README.md QUICKSTART.md 2>/dev/null
    
    if [ $? -eq 0 ]; then
        print_success "Backup created: $BACKUP_FILE"
        return 0
    else
        print_warning "Could not create backup, continuing anyway..."
        return 1
    fi
}

# Prepare deployment package
prepare_deployment() {
    print_info "Preparing deployment package..."
    
    # Check if required files exist
    if [ ! -f "sales-page.html" ] || [ ! -f "index.html" ]; then
        print_error "Required files not found in current directory"
        print_info "Please run this script from the project root directory"
        return 1
    fi
    
    # Create temporary deployment directory
    DEPLOY_TMP="/tmp/cardiomobile-deploy-$$"
    rm -rf $DEPLOY_TMP
    mkdir -p $DEPLOY_TMP
    
    # Copy files
    cp *.html $DEPLOY_TMP/
    cp -r css $DEPLOY_TMP/
    cp -r js $DEPLOY_TMP/
    cp package.json $DEPLOY_TMP/ 2>/dev/null || true
    cp README.md $DEPLOY_TMP/ 2>/dev/null || true
    cp QUICKSTART.md $DEPLOY_TMP/ 2>/dev/null || true
    
    print_success "Deployment package prepared"
    echo "$DEPLOY_TMP"
    return 0
}

# Deploy to server
deploy_to_server() {
    local DEPLOY_TMP=$1
    
    print_info "Deploying to server..."
    
    # Create remote directory if it doesn't exist
    ssh -p $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST "mkdir -p $REMOTE_PATH" 2>/dev/null
    
    # Upload files using rsync
    rsync -e "ssh -p $REMOTE_PORT" -avz --progress \
        --delete \
        --exclude='node_modules' \
        --exclude='.git' \
        --exclude='*.log' \
        --exclude='deploy.sh' \
        --exclude='DEPLOYMENT.md' \
        $DEPLOY_TMP/ \
        $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/
    
    if [ $? -eq 0 ]; then
        print_success "Files uploaded successfully"
        return 0
    else
        print_error "Failed to upload files"
        return 1
    fi
}

# Set permissions
set_permissions() {
    print_info "Setting file permissions..."
    
    ssh -p $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST << 'ENDSSH'
sudo chown -R www-data:www-data /var/www/app.transtechnologies.com/cardiomobile-pro 2>/dev/null || \
    chown -R $USER:$USER /var/www/app.transtechnologies.com/cardiomobile-pro
sudo chmod -R 755 /var/www/app.transtechnologies.com/cardiomobile-pro 2>/dev/null || \
    chmod -R 755 /var/www/app.transtechnologies.com/cardiomobile-pro
sudo find /var/www/app.transtechnologies.com/cardiomobile-pro -type f -exec chmod 644 {} \; 2>/dev/null || \
    find /var/www/app.transtechnologies.com/cardiomobile-pro -type f -exec chmod 644 {} \;
ENDSSH
    
    if [ $? -eq 0 ]; then
        print_success "Permissions set successfully"
        return 0
    else
        print_warning "Could not set permissions (may require manual setup)"
        return 1
    fi
}

# Test deployment
test_deployment() {
    print_info "Testing deployment..."
    
    # Test sales page
    SALES_URL="http://app.transtechnologies.com/cardiomobile-pro/sales-page.html"
    HTTP_CODE=$(curl -o /dev/null -s -w "%{http_code}" $SALES_URL 2>/dev/null)
    
    if [ "$HTTP_CODE" = "200" ]; then
        print_success "Sales page is accessible (HTTP 200)"
    else
        print_warning "Sales page returned HTTP $HTTP_CODE (may need server configuration)"
    fi
    
    # Test demo page
    DEMO_URL="http://app.transtechnologies.com/cardiomobile-pro/index.html"
    HTTP_CODE=$(curl -o /dev/null -s -w "%{http_code}" $DEMO_URL 2>/dev/null)
    
    if [ "$HTTP_CODE" = "200" ]; then
        print_success "Demo page is accessible (HTTP 200)"
    else
        print_warning "Demo page returned HTTP $HTTP_CODE (may need server configuration)"
    fi
}

# Cleanup
cleanup() {
    print_info "Cleaning up temporary files..."
    rm -rf /tmp/cardiomobile-deploy-*
    print_success "Cleanup complete"
}

# Main deployment process
main() {
    print_header
    
    # Step 1: Check SSH connection
    if ! check_ssh; then
        print_error "Deployment aborted due to SSH connection failure"
        exit 1
    fi
    
    # Step 2: Create backup
    create_backup
    
    # Step 3: Prepare deployment
    DEPLOY_TMP=$(prepare_deployment)
    if [ $? -ne 0 ]; then
        print_error "Deployment aborted"
        exit 1
    fi
    
    # Step 4: Deploy to server
    if ! deploy_to_server "$DEPLOY_TMP"; then
        print_error "Deployment failed"
        cleanup
        exit 1
    fi
    
    # Step 5: Set permissions
    set_permissions
    
    # Step 6: Test deployment
    test_deployment
    
    # Step 7: Cleanup
    cleanup
    
    # Success message
    echo ""
    print_success "Deployment completed successfully!"
    echo ""
    print_info "Sales Page URL: ${BLUE}https://app.transtechnologies.com/cardiomobile-pro/sales-page.html${NC}"
    print_info "Demo Page URL:  ${BLUE}https://app.transtechnologies.com/cardiomobile-pro/index.html${NC}"
    echo ""
    print_warning "Next steps:"
    echo "  1. Configure SSL certificate if not already set up"
    echo "  2. Set up contact form email forwarding"
    echo "  3. Test all functionality on the live site"
    echo "  4. Monitor server logs for any errors"
    echo ""
}

# Run main function
main "$@"

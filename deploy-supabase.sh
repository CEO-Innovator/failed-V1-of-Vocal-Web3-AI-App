#!/bin/bash

# Supabase Self-Hosted Quick Deploy Script for Hostinger VPS
# Why: Automated deployment script for Portainer-managed Supabase stack

set -e

echo "🚀 Supabase Self-Hosted Deployment for Vocal Web3"
echo "=================================================="

# Configuration
PROJECT_NAME="supabase-vocal-web3"
PROJECT_DIR="/opt/${PROJECT_NAME}"
DOMAIN=""
EMAIL=""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
check_root() {
    if [[ $EUID -eq 0 ]]; then
        log_error "This script should not be run as root for security reasons"
        exit 1
    fi
}

# Get user input
get_user_input() {
    echo ""
    read -p "Enter your domain name (e.g., vocal-web3.com): " DOMAIN
    read -p "Enter your email for SSL certificates: " EMAIL
    
    if [[ -z "$DOMAIN" || -z "$EMAIL" ]]; then
        log_error "Domain and email are required"
        exit 1
    fi
    
    log_info "Domain: $DOMAIN"
    log_info "Email: $EMAIL"
}

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed"
        exit 1
    fi
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose is not installed"
        exit 1
    fi
    
    # Check Nginx
    if ! command -v nginx &> /dev/null; then
        log_warning "Nginx is not installed. Installing..."
        sudo apt update
        sudo apt install -y nginx
    fi
    
    # Check Certbot
    if ! command -v certbot &> /dev/null; then
        log_warning "Certbot is not installed. Installing..."
        sudo apt update
        sudo apt install -y certbot python3-certbot-nginx
    fi
    
    log_success "Prerequisites check completed"
}

# Setup project directory
setup_project_directory() {
    log_info "Setting up project directory..."
    
    sudo mkdir -p $PROJECT_DIR
    sudo chown $USER:$USER $PROJECT_DIR
    cd $PROJECT_DIR
    
    # Create required directories
    mkdir -p volumes/{db,storage,logs,api}
    mkdir -p supabase/functions
    
    log_success "Project directory created: $PROJECT_DIR"
}

# Generate secure passwords and keys
generate_secrets() {
    log_info "Generating secure secrets..."
    
    # Generate random passwords
    POSTGRES_PASSWORD=$(openssl rand -base64 32)
    JWT_SECRET=$(openssl rand -base64 64)
    DASHBOARD_PASSWORD=$(openssl rand -base64 16)
    LOGFLARE_API_KEY=$(openssl rand -base64 32)
    
    log_success "Secrets generated"
}

# Create environment file
create_env_file() {
    log_info "Creating environment configuration..."
    
    cat > .env << EOF
############################################
# Database Configuration
############################################
POSTGRES_HOST=db
POSTGRES_PORT=5432
POSTGRES_DB=postgres
POSTGRES_PASSWORD=$POSTGRES_PASSWORD

############################################
# JWT Configuration
############################################
JWT_SECRET=$JWT_SECRET
JWT_EXPIRY=3600
ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU

############################################
# API Configuration
############################################
API_EXTERNAL_URL=https://$DOMAIN
SUPABASE_PUBLIC_URL=https://$DOMAIN

############################################
# Studio Configuration
############################################
STUDIO_DEFAULT_ORGANIZATION=Vocal Web3
STUDIO_DEFAULT_PROJECT=vocal-web3-ui
DASHBOARD_USERNAME=supabase
DASHBOARD_PASSWORD=$DASHBOARD_PASSWORD

############################################
# Auth Configuration
############################################
SITE_URL=https://$DOMAIN
ADDITIONAL_REDIRECT_URLS=https://$DOMAIN/**
DISABLE_SIGNUP=false
ENABLE_EMAIL_SIGNUP=true
ENABLE_EMAIL_AUTOCONFIRM=false
ENABLE_PHONE_SIGNUP=false
ENABLE_PHONE_AUTOCONFIRM=false
ENABLE_ANONYMOUS_USERS=false
MFA_ENABLED=false

############################################
# Email Configuration
############################################
SMTP_ADMIN_EMAIL=$EMAIL
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=$EMAIL
SMTP_PASS=your-app-password
SMTP_SENDER_NAME=Vocal Web3

############################################
# Security & Rate Limiting
############################################
ENABLE_CAPTCHA=false
CAPTCHA_PROVIDER=hcaptcha
CAPTCHA_SECRET=
RATE_LIMIT_HEADER=X-Real-IP
RATE_LIMIT_EMAIL_SENT=30
RATE_LIMIT_SMS_SENT=30
RATE_LIMIT_VERIFY=30
RATE_LIMIT_TOKEN_REFRESH=150
RATE_LIMIT_SIGNUP=30

############################################
# PostgREST Configuration
############################################
PGRST_DB_SCHEMAS=public,storage,graphql_public

############################################
# Functions Configuration
############################################
FUNCTIONS_VERIFY_JWT=false

############################################
# Analytics Configuration
############################################
LOGFLARE_API_KEY=$LOGFLARE_API_KEY

############################################
# Image Processing
############################################
IMGPROXY_ENABLE_WEBP_DETECTION=true

############################################
# System Configuration
############################################
DOCKER_SOCKET_LOCATION=/var/run/docker.sock
EOF
    
    log_success "Environment file created"
}

# Setup SSL certificates
setup_ssl() {
    log_info "Setting up SSL certificates..."
    
    # Stop nginx temporarily
    sudo systemctl stop nginx
    
    # Get SSL certificate
    sudo certbot certonly --standalone \
        --email $EMAIL \
        --agree-tos \
        --no-eff-email \
        -d $DOMAIN \
        -d "*.$DOMAIN"
    
    # Start nginx
    sudo systemctl start nginx
    
    log_success "SSL certificates obtained"
}

# Configure Nginx
configure_nginx() {
    log_info "Configuring Nginx reverse proxy..."
    
    sudo tee /etc/nginx/sites-available/$PROJECT_NAME > /dev/null << EOF
server {
    listen 443 ssl http2;
    server_name $DOMAIN;
    
    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;
    
    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    
    # Supabase Studio
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # Supabase API
    location /rest/ {
        proxy_pass http://localhost:8000/rest/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # Supabase Auth
    location /auth/ {
        proxy_pass http://localhost:8000/auth/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # Supabase Storage
    location /storage/ {
        proxy_pass http://localhost:8000/storage/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # Supabase Realtime
    location /realtime/ {
        proxy_pass http://localhost:8000/realtime/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # Edge Functions
    location /functions/ {
        proxy_pass http://localhost:8000/functions/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}

server {
    listen 80;
    server_name $DOMAIN;
    return 301 https://\$server_name\$request_uri;
}
EOF
    
    # Enable site
    sudo ln -sf /etc/nginx/sites-available/$PROJECT_NAME /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl reload nginx
    
    log_success "Nginx configured"
}

# Configure firewall
configure_firewall() {
    log_info "Configuring firewall..."
    
    sudo ufw allow 80/tcp
    sudo ufw allow 443/tcp
    sudo ufw allow 3000/tcp
    sudo ufw allow 8000/tcp
    
    log_success "Firewall configured"
}

# Deploy with Docker Compose
deploy_supabase() {
    log_info "Deploying Supabase stack..."
    
    # Copy docker-compose file (assuming it exists)
    if [[ ! -f "docker-compose.supabase.yml" ]]; then
        log_error "docker-compose.supabase.yml not found in current directory"
        exit 1
    fi
    
    # Deploy
    docker-compose -f docker-compose.supabase.yml up -d
    
    log_success "Supabase stack deployed"
}

# Wait for services to be ready
wait_for_services() {
    log_info "Waiting for services to be ready..."
    
    # Wait for database
    while ! docker exec supabase-db pg_isready -U postgres; do
        sleep 2
    done
    
    # Wait for API
    while ! curl -f http://localhost:8000/rest/v1/ &>/dev/null; do
        sleep 2
    done
    
    log_success "All services are ready"
}

# Display deployment info
display_info() {
    echo ""
    echo "🎉 Supabase Self-Hosted Deployment Complete!"
    echo "=============================================="
    echo ""
    echo "📊 Access Information:"
    echo "  Supabase Studio: https://$DOMAIN"
    echo "  API URL: https://$DOMAIN"
    echo "  Database: $DOMAIN:5432"
    echo ""
    echo "🔐 Credentials:"
    echo "  Dashboard Username: supabase"
    echo "  Dashboard Password: $DASHBOARD_PASSWORD"
    echo "  Database Password: $POSTGRES_PASSWORD"
    echo ""
    echo "⚙️  Configuration:"
    echo "  Project Directory: $PROJECT_DIR"
    echo "  Environment File: $PROJECT_DIR/.env"
    echo ""
    echo "📝 Next Steps:"
    echo "  1. Update your app's Supabase URL to: https://$DOMAIN"
    echo "  2. Update your app's Supabase keys (check .env file)"
    echo "  3. Migrate your data from Supabase Cloud"
    echo "  4. Test all functionality"
    echo ""
    echo "🔧 Management:"
    echo "  View logs: docker-compose -f $PROJECT_DIR/docker-compose.supabase.yml logs"
    echo "  Restart: docker-compose -f $PROJECT_DIR/docker-compose.supabase.yml restart"
    echo "  Stop: docker-compose -f $PROJECT_DIR/docker-compose.supabase.yml down"
    echo ""
}

# Main execution
main() {
    log_info "Starting Supabase self-hosted deployment..."
    
    check_root
    get_user_input
    check_prerequisites
    setup_project_directory
    generate_secrets
    create_env_file
    setup_ssl
    configure_nginx
    configure_firewall
    deploy_supabase
    wait_for_services
    display_info
    
    log_success "Deployment completed successfully!"
}

# Run main function
main "$@"
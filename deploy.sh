#!/bin/bash
# ENCRYPTILLE School System - Deployment Script
echo "🚀 ENCRYPTILLE School System Deployment"
echo "========================================"

# Deploy with Docker
deploy_docker() {
    echo "Deploying with Docker..."
    docker-compose down
    docker-compose build --no-cache
    docker-compose up -d
    echo "Waiting for database..."
    sleep 10
    docker-compose exec backend npx prisma migrate deploy
    echo "✅ Deployment complete!"
    echo "Frontend: http://localhost"
    echo "Backend: http://localhost:5000/api"
}

# Deploy frontend only
deploy_frontend() {
    echo "Building frontend..."
    cd app && npm install && npm run build
    echo "✅ Frontend built!"
}

# Deploy backend only  
deploy_backend() {
    echo "Building backend..."
    cd backend && npm install && npx prisma generate && npm run build
    echo "✅ Backend built!"
}

# Main
case "${1:-all}" in
    all) deploy_docker ;;
    frontend) deploy_frontend ;;
    backend) deploy_backend ;;
    *) echo "Usage: ./deploy.sh [all|frontend|backend]" ;;
esac

#!/bin/bash

# Production deployment script
set -e

echo "Starting deployment..."

# Build and test backend
echo "Testing backend..."
python -m pytest tests/ -v

# Build frontend
echo "Building frontend..."
cd frontend
npm ci
npm run build
cd ..

# Deploy with Docker
echo "Deploying with Docker..."
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d

echo "Deployment completed successfully!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost"
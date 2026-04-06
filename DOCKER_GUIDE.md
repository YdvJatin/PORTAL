# Docker Deployment Guide - ProNexus Job Portal

## Overview

This guide covers the complete Docker and Docker Compose setup for ProNexus Job Portal. The setup includes multi-stage builds for optimization, MongoDB containerization, and a production-ready Nginx reverse proxy.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  ┌──────────────┐     ┌──────────────┐                │
│  │   Nginx      │     │   Frontend   │                │
│  │  Proxy (80)  │────→│  Nginx (3000)│                │
│  │  (443 SSL)   │     │              │                │
│  └──────────────┘     └──────────────┘                │
│        │                       │                       │
│        │                       ▼                       │
│        │              ┌──────────────┐                │
│        │              │   Frontend   │                │
│        │              │   App (3000) │                │
│        │              └──────────────┘                │
│        │                       │                      │
│        └──────────┬────────────┘                     │
│                   ▼                                   │
│          ┌──────────────────┐                        │
│          │    Backend       │                        │
│          │  API (5000)      │                        │
│          │  Node.js + TS    │                        │
│          └──────────────────┘                        │
│                   │                                   │
│                   ▼                                   │
│          ┌──────────────────┐                        │
│          │    MongoDB       │                        │
│          │   (27017)        │                        │
│          └──────────────────┘                        │
│                                                       │
└─────────────────────────────────────────────────────────┘
```

## Prerequisites

- **Docker Desktop** (version 20.10 or higher)
  - Windows: [Download](https://docs.docker.com/desktop/install/windows-install/)
  - Mac: [Download](https://docs.docker.com/desktop/install/mac-install/)
  - Linux: [Follow Installation Guide](https://docs.docker.com/engine/install/)
- **Docker Compose** (included in Docker Desktop)
- Optional: Git for version control

## Quick Start

### 1. Environment Setup

Create a `.env` file from the example:

```bash
cp .env.docker.example .env
```

Edit `.env` and update credentials:

```env
MONGO_USER=admin
MONGO_PASSWORD=your-secure-password
JWT_SECRET=your-jwt-secret-key
NODE_ENV=production
```

### 2. Start Services (Development)

```bash
# Start all services with development overrides
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 3. Verify Services

```bash
# Check containers status
docker-compose ps

# Test backend
curl http://localhost:5000

# Test frontend
curl http://localhost:3000
```

## Image Sizes

### Multi-Stage Build Optimization

**Backend Image:**
- Build stage: ~500 MB (includes full Node + TypeScript)
- Final stage: ~180 MB (only runtime Node + production dependencies)
- **Reduction: ~64%**

**Frontend Image:**
- Build stage: ~1.2 GB (Node + build tools)
- Final stage: ~20 MB (nginx + static files)
- **Reduction: ~98%**

## Docker Files

### Backend Dockerfile

**Features:**
- Multi-stage build (builder + runtime)
- Alpine Linux for minimal size
- Production dependencies only
- Health checks
- Non-root user (optional)

**Build Command:**
```bash
docker build -t pronexus-backend:latest ./Backend
```

**Run Command:**
```bash
docker run -d \
  -p 5000:5000 \
  -e MONGO_URI=mongodb://admin:password@mongodb:27017/pronexus_db \
  -e JWT_SECRET=your-secret \
  --name pronexus-backend \
  pronexus-backend:latest
```

### Frontend Dockerfile

**Features:**
- Multi-stage build (Node builder + nginx runtime)
- Nginx with gzip compression
- Security headers configured
- API proxy to backend
- Alpine Linux nginx image

**Build Command:**
```bash
docker build -t pronexus-frontend:latest ./Frontend
```

**Run Command:**
```bash
docker run -d \
  -p 3000:3000 \
  -e REACT_APP_API_URL=http://localhost:5000 \
  --name pronexus-frontend \
  pronexus-frontend:latest
```

## Docker Compose Services

### MongoDB

**Configuration:**
- Image: `mongo:7.0-alpine`
- Port: 27017
- Authentication: Enabled
- Volumes: `mongodb_data`, `mongodb_config`
- Health Check: Included

**Environment Variables:**
```
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=pronexus
MONGO_INITDB_DATABASE=pronexus_db
```

**Access:**
```bash
# Connect to MongoDB
docker-compose exec mongodb mongosh

# List databases
show dbs

# Use pronexus_db
use pronexus_db

# List collections
show collections
```

### Backend Service

**Configuration:**
- Depends on: MongoDB
- Health Check: Every 30 seconds
- Volumes: `./uploads` (persistent)
- Networks: Internal bridge

**Environment Variables:**
```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb://admin:pronexus@mongodb:27017/pronexus_db?authSource=admin
JWT_SECRET=your-secret-key
API_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:3000
```

**Logs:**
```bash
docker-compose logs -f backend
```

### Frontend Service

**Configuration:**
- Depends on: Backend
- Serves on: Port 3000
- Web Server: Nginx
- Static files with caching

**Nginx Configuration:**
- Gzip compression enabled
- API proxy to backend
- Security headers
- Cache headers for static assets

**Logs:**
```bash
docker-compose logs -f frontend
```

### Nginx Reverse Proxy (Production)

**Features:**
- SSL/TLS termination
- HTTP to HTTPS redirect
- Load balancing across services
- Security headers
- Rate limiting ready

**Activation:**
```bash
# Run with production profile
docker-compose --profile production up -d
```

**SSL Setup:**
Generate self-signed cert for testing:
```bash
mkdir -p ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout ssl/self-signed.key \
  -out ssl/self-signed.crt
```

## Development Workflow

### Override Configuration

Development uses `docker-compose.override.yml` automatically:

```bash
# Development (default)
docker-compose up -d

# Production (without overrides)
docker-compose -f docker-compose.yml up -d
```

### Development Features

**Backend:**
- Hot reload with `npm run dev`
- Source code mounted as volume
- TypeScript compiled on change

**Frontend:**
- Source code mounted
- Automatic rebuild on file change
- Browser sync enabled

**MongoDB:**
- No authentication required in dev
- Data persisted in volume

### Enable Live Reload

Edit `docker-compose.override.yml` to mount volumes:

```yaml
backend:
  volumes:
    - ./Backend:/app
    - /app/node_modules
```

## Production Deployment

### Environment Configuration

Create `.env` for production:

```env
NODE_ENV=production
MONGO_USER=produser
MONGO_PASSWORD=strong-password-here
JWT_SECRET=generate-strong-random-key
CORS_ORIGIN=https://yourdomain.com
API_URL=https://yourdomain.com
```

### Building Images

```bash
# Build all images
docker-compose build

# Build specific service
docker-compose build backend

# Build with BuildKit (faster)
DOCKER_BUILDKIT=1 docker-compose build
```

### Pushing to Registry

```bash
# Tag images
docker tag pronexus-backend:latest myregistry/pronexus-backend:1.0.0
docker tag pronexus-frontend:latest myregistry/pronexus-frontend:1.0.0

# Push to Docker Hub or private registry
docker push myregistry/pronexus-backend:1.0.0
docker push myregistry/pronexus-frontend:1.0.0
```

### Health Checks

All services include health checks:

```bash
# View health status
docker-compose ps

# Check detailed health
docker inspect pronexus-backend --format='{{.State.Health}}'
```

**Intervals:**
- Backend: 30s
- Frontend: 30s
- MongoDB: 10s

## Networking

### Internal Communication

Services communicate via service names:
- Backend: `http://backend:5000`
- Frontend: `http://frontend:3000`
- MongoDB: `mongodb://admin:password@mongodb:27017`

### External Ports

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- MongoDB: `localhost:27017` (dev only)
- Nginx Proxy: `https://localhost` (production)

## Data Persistence

### Volumes

**MongoDB:**
- `mongodb_data`: Database files
- `mongodb_config`: Configuration

**Backend:**
- `./Backend/uploads`: User uploads (bind mount)

### Backup MongoDB Data

```bash
# Dump database
docker-compose exec mongodb mongodump --username admin --password pronexus --authenticationDatabase admin --out /backup

# Copy from container
docker cp pronexus-mongodb:/backup ./mongodb-backup

# Restore database
docker-compose exec mongodb mongorestore --username admin --password pronexus --authenticationDatabase admin /backup
```

## Troubleshooting

### Container Won't Start

```bash
# Check logs
docker-compose logs backend

# Check specific error
docker-compose logs --tail 50 mongodb
```

### Connection Issues

```bash
# Test connectivity from frontend to backend
docker-compose exec frontend curl http://backend:5000

# Test MongoDB connection
docker-compose exec backend mongosh mongodb://admin:pronexus@mongodb:27017/pronexus_db?authSource=admin
```

### Out of Disk Space

```bash
# Clean up images and containers
docker system prune -a

# Remove volumes (⚠️ Deletes data)
docker volume prune
```

### Port Already in Use

```bash
# Change ports in docker-compose.yml
# Or kill existing process
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Linux/Mac
lsof -i :3000
kill -9 <PID>
```

## Performance Optimization

### Cache Strategy

**Build Cache:**
```bash
# Rebuild without cache
docker-compose build --no-cache
```

**Layer Optimization:**
- Dependencies cached separately
- Source code changes don't invalidate dependency layers
- Multi-stage reduces final image size

### Resource Limits

Add to `docker-compose.yml`:

```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M
```

## Security Considerations

### Best Practices

1. **Never commit `.env` to git**
   ```bash
   echo ".env" >> .gitignore
   ```

2. **Use strong secrets in production**
   ```bash
   openssl rand -base64 32  # Generate JWT secret
   ```

3. **Run containers as non-root** (already configured)

4. **Scan images for vulnerabilities**
   ```bash
   docker scan pronexus-backend:latest
   ```

5. **Keep images updated**
   ```bash
   docker pull node:20-alpine
   docker pull mongo:7.0-alpine
   docker pull nginx:alpine
   ```

### Environment Secrets

Use Docker secrets for production swarms:

```bash
echo "your-jwt-secret" | docker secret create jwt_secret -
```

## Monitoring and Logging

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Last 100 lines
docker-compose logs --tail 100 mongodb

# Follow with timestamps
docker-compose logs -f -t backend
```

### Container Stats

```bash
# Real-time resource usage
docker stats

# Specific container
docker stats pronexus-backend
```

### Health Status

```bash
# Check health of containers
docker-compose ps

# Inspect health details
docker inspect pronexus-backend --format='{{json .State.Health}}'
```

## Advanced Usage

### Scaling Services

```bash
# Scale backend instances (with load balancer)
docker-compose up -d --scale backend=3
```

### Custom Compose Files

```bash
# Use production config
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Use custom .env
docker-compose --env-file .env.prod up -d
```

### Docker Network Details

```bash
# List networks
docker network ls

# Inspect network
docker network inspect pronexus_pronexus_network

# Connect additional container
docker network connect pronexus_pronexus_network <container-id>
```

## Updating Services

### Update Image

```bash
# Pull latest base images
docker-compose pull

# Rebuild and restart
docker-compose up -d --build
```

### Zero-Downtime Deploy

```bash
# Start new containers before stopping old ones
docker-compose up -d --no-deps --build backend
docker-compose up -d --no-deps --build frontend
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build and Push Docker Images

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build images
        run: docker-compose build
      - name: Push to registry
        run: |
          echo ${{ secrets.DOCKER_PASSWORD }} | docker login -u ${{ secrets.DOCKER_USERNAME }} --password-stdin
          docker push myregistry/pronexus-backend:latest
          docker push myregistry/pronexus-frontend:latest
```

## Useful Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose stop

# Start stopped services
docker-compose start

# Restart services
docker-compose restart backend

# Remove containers (keep volumes)
docker-compose down

# Remove everything (⚠️ deletes data)
docker-compose down -v

# Pull images
docker-compose pull

# Build images
docker-compose build --parallel

# Execute command in container
docker-compose exec backend npm run build

# View service logs
docker-compose logs -f service-name

# Check services status
docker-compose ps

# Validate compose file
docker-compose config

# Events stream
docker-compose events

# Resource usage
docker stats

# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune
```

## Frequently Asked Questions

**Q: Can I run this on Windows/Mac?**
A: Yes, Docker Desktop handles all platform differences transparently.

**Q: How do I access MongoDB from my machine?**
A: Use `localhost:27017` with credentials from `.env`. Recommend using MongoDB Compass.

**Q: Can I use this with Kubernetes?**
A: Yes, docker-compose can be converted to Kubernetes manifests using Kompose.

**Q: How do I enable SSL in development?**
A: Generate self-signed cert and update nginx.conf SSL paths.

**Q: What if MongoDB needs more disk space?**
A: Increase docker volume limits or use host mount: `./data:/data/db`

## Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Container Security](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html)

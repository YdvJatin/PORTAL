# Stage 1: Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy TypeScript source files
COPY tsconfig.json ./
COPY server.ts ./
COPY utils/ ./utils/
COPY middleware/ ./middleware/
COPY models/ ./models/
COPY routes/ ./routes/
COPY config/ ./config/

# Build TypeScript to JavaScript
RUN npm run build

# Stage 2: Runtime Stage
FROM node:20-alpine

WORKDIR /app

# Copy package files from builder
COPY package*.json ./

# Install only production dependencies
RUN npm install --production

# Copy compiled JavaScript and other necessary files from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/utils ./utils

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start server
CMD ["npm", "start"]

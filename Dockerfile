# Stage 1: Install dependencies
FROM node:20-alpine AS deps
WORKDIR /app

# Copy package files
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./

# Install dependencies with cache optimization
RUN --mount=type=cache,target=/root/.npm \
    npm ci --only=production --prefer-offline --no-audit --no-fund

# Stage 2: Build the application (if needed)
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files and production dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Install all dependencies (including devDependencies) for build
RUN --mount=type=cache,target=/root/.npm \
    npm install --prefer-offline --no-audit --no-fund

# Build the application (if you have a build script)
RUN if [ -f package.json ] && grep -q '"build"' package.json; then npm run build; fi

# Stage 3: Production image
FROM node:20-alpine AS production
WORKDIR /app

ENV NODE_ENV=production

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodeapp -u 1001

# Copy production dependencies
COPY --from=deps --chown=nodeapp:nodejs /app/node_modules ./node_modules

# Copy application source code
COPY --chown=nodeapp:nodejs . .

# If you built your app in stage 2, copy the dist folder
# COPY --from=builder --chown=nodeapp:nodejs /app/dist ./dist

# Copy package.json
COPY --chown=nodeapp:nodejs package.json .

USER nodeapp

EXPOSE 8080
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

# Health check (adjust the endpoint based on your app)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/health || exit 1

# Use node directly to run your app (adjust based on your package.json)
CMD ["node", "server.js"]
# OR if you have a start script: CMD ["npm", "start"]
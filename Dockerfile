# ---- Base ----
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "src/index.js"]

# Note: This Dockerfile is intentionally simple (single-stage-ish).
# For multi-stage builds with asset compilation, add a build stage.

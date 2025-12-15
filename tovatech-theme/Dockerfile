# Lightweight Node image
FROM node:18-alpine

# Install bash and git (optional, helpful for tooling)
RUN apk add --no-cache bash git

# Create app directory
WORKDIR /usr/src/app

# Install Stencil CLI globally
RUN npm install -g @bigcommerce/stencil-cli

# Copy only package manifests if present to leverage layer caching
COPY package.json package-lock.json* ./

# Install project dependencies if package.json exists
RUN if [ -f package.json ]; then npm ci || npm install; fi

# Expose Stencil default port
EXPOSE 3000

# Default command runs a shell; compose will override
CMD ["bash"]

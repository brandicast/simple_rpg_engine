FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install production (and dev) dependencies
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build the project (optional, for production image)
# This will compile Vite assets; the dev servers can also run without this step.
RUN npm run build

# Expose common ports used by Vite dev server and tool servers
EXPOSE 5173 5180 5181 5182 5183

# Add entrypoint script
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

ENV RUN_MODE=both

ENTRYPOINT ["docker-entrypoint.sh"]

# Use official Playwright image with all browsers pre-installed
FROM mcr.microsoft.com/playwright:v1.40.0-focal

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project files
COPY . .

# Create directories for test results
RUN mkdir -p test-results/screenshots test-results/videos test-results/traces

# Set environment variables
ENV CI=true
ENV NODE_ENV=test

# Create non-root user for security
RUN useradd -ms /bin/bash playwright
RUN chown -R playwright:playwright /app
USER playwright

# Default command to run tests
CMD ["npm", "test"]

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node --version || exit 1

# Labels for metadata
LABEL maintainer="your-email@example.com"
LABEL description="Playwright E2E Testing Suite"
LABEL version="1.0.0"

FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY src/ ./src/
COPY tsconfig.json ./

# Build the project
RUN npm run build

# Expose port (adjust if needed)
EXPOSE 8082

# Start the application
CMD ["npm", "start"]
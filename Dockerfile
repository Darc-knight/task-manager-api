
# Use an official Node.js image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY app.js ./

# Expose application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]

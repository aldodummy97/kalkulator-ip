# Gunakan image Node.js versi 18
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json dan install dependencies
COPY package.json ./
RUN npm install

# Copy seluruh file aplikasi
COPY . .

# Port aplikasi
EXPOSE 3000

# Jalankan server
CMD ["npm", "start"]
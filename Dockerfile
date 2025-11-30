# ---------- 1) Build stage ----------
FROM node:20-alpine AS build

WORKDIR /app

# Copy only package files first (better caching)
COPY package*.json ./

# Install dependencies (ignore peer dependency conflicts)
RUN npm install --legacy-peer-deps

# Copy the rest of the source code
COPY . .

# Build the production-ready static files
RUN npm run build


# ---------- 2) Run stage (Nginx) ----------
FROM nginx:alpine

# Copy React build from the previous stage to Nginx html folder
COPY --from=build /app/build /usr/share/nginx/html

# SPA routing config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

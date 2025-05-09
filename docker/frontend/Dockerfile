# ---------- build stage ----------
    FROM node:20-alpine AS builder

    WORKDIR /app
    
    # Copy all necessary build files
    COPY frontend/package.json frontend/package-lock.json frontend/vite.config.js ./
    RUN npm ci   # now works because lock file is copied
    
    # Copy the rest of the app
    COPY frontend/ /app
    RUN npm run build     # → static assets in /app/dist
    
    # Serve stage
    FROM nginx:1.25-alpine

    COPY --from=builder /app/dist /usr/share/nginx/html

    # ✅ Copy custom Nginx config
    COPY docker/frontend/default.conf /etc/nginx/conf.d/default.conf

    EXPOSE 80
    CMD ["nginx", "-g", "daemon off;"]
    
    
# # # ---------- Build Stage ----------
# # FROM node:18 AS build

# # WORKDIR /app

# # COPY package*.json ./
# # RUN npm install

# # COPY . .
# # RUN npm run build

# # # ---------- Production Stage ----------
# # FROM nginx:alpine

# # COPY --from=build /app/dist /usr/share/nginx/html

# # EXPOSE 80

# # CMD ["nginx", "-g", "daemon off;"]






# FROM node:18-alpine

# WORKDIR /app

# COPY package*.json ./
# RUN npm install

# COPY . .

# EXPOSE 5173

# CMD ["npm", "run", "dev", "--", "--host"]










# ---------- Build ----------
FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ---------- Run ----------
FROM nginx:alpine

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# SPA routing config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built files
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

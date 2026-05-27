# Use Node for build stage
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Use nginx for serving React build
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Update nginx port config to match requirements
RUN sed -i 's/listen  *80;/listen 5173;/g' /etc/nginx/conf.d/default.conf
EXPOSE 5173
CMD ["nginx", "-g", "daemon off;"]

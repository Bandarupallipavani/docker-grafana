FROM node:20-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install

# This must be set at BUILD time, not run time, since Vite bakes
# env vars into the static JS bundle.
ARG VITE_API_URL=http://localhost:4000
ENV VITE_API_URL=$VITE_API_URL

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

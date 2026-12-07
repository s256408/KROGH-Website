# Self-hosting: build and serve the site with nginx.
#   docker build -t band-website .
#   docker run -p 8080:80 band-website     -> http://localhost:8080
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN node scripts/build.mjs

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

FROM node:20-alpine AS build
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY package-lock.json ./
COPY apps/web/package.json ./apps/web/package.json

RUN npm ci

COPY apps/web ./apps/web
RUN npm run build -w @avance/web

FROM nginx:stable-alpine
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80

FROM node:20-alpine AS base
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY package-lock.json ./
COPY apps/api/package.json ./apps/api/package.json

RUN npm ci

COPY apps/api ./apps/api
RUN npm run build -w @avance/api

EXPOSE 4000
CMD ["npm", "run", "start", "-w", "@avance/api"]

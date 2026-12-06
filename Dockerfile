FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production

RUN apt-get update && apt-get install -y --no-install-recommends \
    bash \
    python3 \
    gcc \
    g++ \
    libc6-dev \
    openjdk-17-jdk-headless \
    golang \
    rustc \
    php-cli \
    ruby \
    sqlite3 \
    r-base-core \
    ghc \
    mono-mcs \
    mono-runtime \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev && npm install --no-save tsx
COPY --from=build /app/dist ./dist
COPY server ./server
EXPOSE 3000
CMD ["npm", "start"]

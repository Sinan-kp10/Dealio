
FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
&& rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci

COPY . .

RUN DIRECT_URL="postgresql://user:password@localhost:5432/dealio" npx prisma generate --config prisma7.config.ts

RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]

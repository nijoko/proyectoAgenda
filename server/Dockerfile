# Nueva configuración optimizada
FROM node:24-alpine AS builder

# Aumentar memoria para construcción
ENV NODE_OPTIONS="--max-old-space-size=2048"

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Generar cliente Prisma primero
COPY prisma ./prisma
RUN npx prisma generate


RUN npm install google-auth-library@latest

COPY . .
RUN npm run build

# Etapa final
FROM node:24-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./


ENV NODE_ENV=production
EXPOSE 4000

CMD ["node", "dist/main.js"]
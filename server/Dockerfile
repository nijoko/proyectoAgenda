# Nueva configuración optimizada
FROM node:24-alpine AS builder

# Aumentar memoria para construcción
ENV NODE_OPTIONS="--max-old-space-size=2048"

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Generar cliente Prisma primero (esto es seguro durante el build, no necesita DB)
COPY prisma ./prisma



# --- ¡ELIMINA O COMENTA ESTAS LÍNEAS! ---
# RUN if [ "$NODE_ENV" = "development" ]; then \
#       npx prisma migrate dev --name init && \
#       npx prisma db seed; \
#     fi
# ----------------------------------------

COPY . .
RUN npx prisma generate
RUN npm run build

# Etapa final
FROM node:24-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

ENV NODE_ENV=production
ENV NODE_OPTIONS="--max-old-space-size=2048"
EXPOSE 4000

CMD ["node", "dist/main.js"]
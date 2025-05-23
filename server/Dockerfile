# Usa una imagen base de Node.js
FROM node:24-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app/server

# Copia los archivos de configuración de package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente de la aplicación
COPY . .

# Genera el cliente de Prisma (importante para que el backend pueda interactuar con la DB)
RUN npx prisma generate

# Expone el puerto en el que NestJS escucha (por defecto 3000)
EXPOSE 4000

# Comando para iniciar la aplicación (en modo desarrollo o producción)
# Para producción, es mejor usar `npm run start:prod` o un proceso como PM2
CMD ["npm", "run", "start:dev"]
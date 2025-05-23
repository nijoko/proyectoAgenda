# Usa una imagen base de Node.js
FROM node:24-alpine

# Establece el directorio de trabajo
WORKDIR /app/frontend

# Copia los archivos de package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Expone el puerto en el que Next.js escucha (por defecto 3000 o 3001 si el backend ya usa 3000)
EXPOSE 3000 

# Comando para iniciar la aplicación Next.js
CMD ["npm", "run", "dev"]
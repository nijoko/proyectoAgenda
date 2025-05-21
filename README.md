#levantar el contenedor
docker-compose up --build

#actualizar models de prisma
docker-compose exec server npx prisma migrate dev --name init

#bajar el contenedor
docker-compose down
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
import * as cookieParser from 'cookie-parser';

dotenv.config({ path: resolve(__dirname, '../../.env') });

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Middleware crucial
  app.use(cookieParser());
  
  // CORS mejorado para desarrollo
  app.enableCors({
    origin: ['http://localhost:3000', 'http://0.0.0.0:3000', 'http://127.0.0.1:3000'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true, // Permitir cookies
    exposedHeaders: ['Authorization'] // Exponer headers personalizados
  });
  
  await app.listen(4000, '0.0.0.0');
  console.log(`Servidor corriendo en http://0.0.0.0:4000`);
}
bootstrap();

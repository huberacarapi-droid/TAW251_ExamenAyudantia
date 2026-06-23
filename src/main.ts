/*import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(3000);
}
bootstrap();*/

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Configurar OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Hotel Reservations API')
    .setDescription('API para gestión de habitaciones y reservas de hotel')
    .setVersion('1.0')
    .addTag('Habitaciones', 'Operaciones CRUD para habitaciones')
    .addTag('Reservas', 'Operaciones para reservas y disponibilidad')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Configurar Scalar
  app.use(
    '/docs',
    apiReference({
      spec: {
        content: document,
      },
    }),
  );

  // Puerto
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Aplicación ejecutándose en http://localhost:${port}`);
  console.log(`Documentación disponible en http://localhost:${port}/docs`);
}
bootstrap();
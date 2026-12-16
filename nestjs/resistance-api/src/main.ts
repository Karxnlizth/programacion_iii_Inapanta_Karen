import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // elimina del body las propiedades no declaradas en el DTO
      forbidNonWhitelisted: true,   // y si llegan, responde 400 en vez de ignorarlas en silencio
      transform: true,              // convierte el JSON plano en una instancia real del DTO
      transformOptions: {
        enableImplicitConversion: false,  // las conversiones se piden con @Type(), explícitas
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();


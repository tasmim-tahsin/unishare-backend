import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // Strip properties that are not in DTO
      forbidNonWhitelisted: true, // Throw error if extra properties exist
      transform: true,       // Automatically transform types (e.g., string to number)
    }),
  );


  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

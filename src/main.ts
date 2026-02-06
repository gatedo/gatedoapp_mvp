import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS (MVP)
  app.enableCors({
    origin: ['https://app.gatedo.com', 'https://gatedo.com'],
    credentials: true,
  });

  await app.listen(process.env.PORT || 3000);
}
bootstrap();

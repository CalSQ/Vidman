import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthGuard } from './guards/auth.guard';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.useGlobalGuards(new AuthGuard());

  // Middlewares
  app.enableCors({
    origin:
      process.env.NODE_ENV === 'development'
        ? 'http://localhost:3001'
        : 'http://localhost:3001',
    credentials: true,
  });

  try {
    await app.listen(process.env.PORT);
    console.log(
      `Running on port ${process.env.PORT} in ${process.env.NODE_ENV} mode`,
    );
  } catch (err) {
    throw new Error(`Could not listen for port: ${process.env.PORT} - ${err}`);
  }
}

bootstrap().catch(console.error);

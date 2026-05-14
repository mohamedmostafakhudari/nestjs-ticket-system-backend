import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  console.log('CWD:', process.cwd());

  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const PORT = process.env.PORT ?? 3000;

  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  await app.listen(PORT);

  console.log(`${process.env.APP_NAME} is running on: ${await app.getUrl()}`);
}
bootstrap();

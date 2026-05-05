import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT ?? 3000;

  app.enableVersioning({
    type: VersioningType.URI,
  });

  await app.listen(PORT);

  console.log(`${process.env.APP_NAME} is running on: ${await app.getUrl()}`);
}
bootstrap();

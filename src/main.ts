import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configDotenv } from 'dotenv';

async function bootstrap() {
  configDotenv();
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 4000;

  await app.listen(port);
  console.log(`Home Library service is running on port ${port}`);
}
bootstrap();

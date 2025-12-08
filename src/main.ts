import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { configDotenv } from 'dotenv';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import * as swaggerUi from 'swagger-ui-express';
import * as YAML from 'yamljs';
import { join } from 'node:path';

async function bootstrap() {
  configDotenv();

  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalPipes(new ValidationPipe());

  const swaggerDocument = YAML.load(join(__dirname, '..', 'doc', 'api.yaml'));

  app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`Home Library service is running on port ${port}`);
}
bootstrap();

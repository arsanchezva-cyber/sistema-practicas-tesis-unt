import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  
  // CORS
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });
  
  // Validación global
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));
  
  const port = configService.get('PORT') || 4000;
  await app.listen(port);
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`📝 Endpoints disponibles:`);
  console.log(`   GET  /estudiantes`);
  console.log(`   GET  /empresas`);
  console.log(`   POST /auth/login`);
  console.log(`   GET  /practicas/ofertas`);
  console.log(`   GET  /tesis`);
  console.log(`   GET  /reportes/dashboard`);
}
bootstrap();
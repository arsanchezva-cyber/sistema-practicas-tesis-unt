import { Module } from '@nestjs/common';
import { EstudiantesController } from './estudiantes.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EstudiantesController],
})
export class EstudiantesModule {}
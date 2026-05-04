import { Module } from '@nestjs/common';
import { EmpresasController } from './empresas.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EmpresasController],
})
export class EmpresasModule {}
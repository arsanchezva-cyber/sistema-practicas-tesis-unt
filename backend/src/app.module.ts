import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PracticasModule } from './practicas/practicas.module';
import { TesisModule } from './tesis/tesis.module';
import { ReportesModule } from './reportes/reportes.module';
import { EmpresasModule } from './empresas/empresas.module';
import { EstudiantesModule } from './estudiantes/estudiantes.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    PracticasModule,
    TesisModule,
    ReportesModule,
    EmpresasModule,
    EstudiantesModule,
  ],
})
export class AppModule {}
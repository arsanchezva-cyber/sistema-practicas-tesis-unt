import { Injectable } from '@nestjs/common';
import { TrpcService } from './trpc.service';
import { z } from 'zod';
import { AuthService } from '../auth/auth.service';
import { ReportesService } from '../reportes/reportes.service';

@Injectable()
export class TrpcRouter {
  constructor(
    private readonly trpc: TrpcService,
    private readonly authService: AuthService,
    private readonly reportesService: ReportesService,
  ) {}

  appRouter = this.trpc.router({
    // Endpoint de prueba
    health: this.trpc.procedure.query(() => {
      return { status: 'ok', timestamp: new Date().toISOString() };
    }),
    
    // Login
    login: this.trpc.procedure
      .input(z.object({ email: z.string().email(), password: z.string() }))
      .mutation(async ({ input }) => {
        return this.authService.login(input.email, input.password);
      }),
    
    // Ofertas
    getOfertas: this.trpc.procedure
      .query(async () => {
        return [
          { id: 1, titulo: 'Práctica en Desarrollo Web', empresa: 'Tech Solutions', vacantes: 3 },
          { id: 2, titulo: 'Análisis de Datos', empresa: 'Data Corp', vacantes: 2 },
        ];
      }),

    // Reportes
    generateReportePracticas: this.trpc.procedure
      .input(z.object({ fechaInicio: z.date(), fechaFin: z.date() }))
      .mutation(async ({ input }) => {
        return { url: `/reports/practicas-${Date.now()}.pdf` };
      }),

    getDashboardStats: this.trpc.procedure.query(async () => {
      return this.reportesService.getDashboardStats();
    }),
  });
}

export type AppRouter = TrpcRouter['appRouter'];
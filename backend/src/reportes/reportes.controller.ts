import { Controller, Get, Query } from '@nestjs/common';
import { ReportesService } from './reportes.service';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}
  
  @Get('pdf/practicas')
  async generarPDFPracticas(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    const start = fechaInicio ? new Date(fechaInicio) : undefined;
    const end = fechaFin ? new Date(fechaFin) : undefined;
    const url = await this.reportesService.generarReportePracticas(start, end);
    return { url: `http://localhost:4000${url}` };
  }

  @Get('pdf/tesis')
  async generarPDFTesis() {
    const url = await this.reportesService.generarReporteTesis();
    return { url: `http://localhost:4000${url}` };
  }

  @Get('pdf/empresas')
  async generarPDFEmpresas() {
    const url = await this.reportesService.generarReporteEmpresas();
    return { url: `http://localhost:4000${url}` };
  }

  @Get('pdf/completo')
  async generarPDFCompleto() {
    const url = await this.reportesService.generarReporteCompleto();
    return { url: `http://localhost:4000${url}` };
  }
}
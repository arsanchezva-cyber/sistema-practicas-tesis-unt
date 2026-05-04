import { Controller, Get, Query } from '@nestjs/common';
import { ReportesService } from './reportes.service';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get('dashboard')
  async getDashboardStats() {
    return this.reportesService.getDashboardStats();
  }

  @Get('pdf/practicas')
  async generarPDFPracticas(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    const start = fechaInicio ? new Date(fechaInicio) : undefined;
    const end = fechaFin ? new Date(fechaFin) : undefined;
    const pdfBuffer = await this.reportesService.generarReportePracticas(start, end);
    
    return pdfBuffer;
  }

  @Get('pdf/tesis')
  async generarPDFTesis(@Query('fechaInicio') fechaInicio?: string, @Query('fechaFin') fechaFin?: string) {
    const start = fechaInicio ? new Date(fechaInicio) : undefined;
    const end = fechaFin ? new Date(fechaFin) : undefined;
    const pdfBuffer = await this.reportesService.generarReporteTesis(start, end);
    
    return pdfBuffer;
  }

  @Get('pdf/empresas')
  async generarPDFEmpresas() {
    const pdfBuffer = await this.reportesService.generarReporteEmpresas();
    return pdfBuffer;
  }

  @Get('pdf/completo')
  async generarPDFCompleto() {
    const pdfBuffer = await this.reportesService.generarReporteCompleto();
    return pdfBuffer;
  }
}
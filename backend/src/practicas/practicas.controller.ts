import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PracticasService } from './practicas.service';

@Controller('practicas')
export class PracticasController {
  constructor(private readonly practicasService: PracticasService) {}

  @Get('ofertas')
  async getOfertas() {
    return this.practicasService.getOfertas();
  }

  @Get('ofertas/:id')
  async getOfertaById(@Param('id') id: string) {
    return this.practicasService.getOfertaById(parseInt(id));
  }

  @Post('ofertas')
  async createOferta(@Body() body: any) {
    return this.practicasService.createOferta(body);
  }

  @Post('postular')
  async postular(@Body() body: { ofertaId: number; estudianteId: number }) {
    return this.practicasService.postular(body);
  }

  @Get('postulaciones/:estudianteId')
  async getPostulaciones(@Param('estudianteId') estudianteId: string) {
    return this.practicasService.getPostulacionesByEstudiante(parseInt(estudianteId));
  }

  @Get('mis-practicas/:estudianteId')
  async getMisPracticas(@Param('estudianteId') estudianteId: string) {
    return this.practicasService.getPracticasByEstudiante(parseInt(estudianteId));
  }

  @Get('todas')
  async getAllPracticas() {
    return this.practicasService.getAllPracticas();
  }
}
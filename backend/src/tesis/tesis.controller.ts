import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { TesisService } from './tesis.service';

@Controller('tesis')
export class TesisController {
  constructor(private readonly tesisService: TesisService) {}

  @Get()
  async findAll(@Query('estudianteId') estudianteId?: string) {
    if (estudianteId) {
      return this.tesisService.findAll(parseInt(estudianteId));
    }
    return this.tesisService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tesisService.findOne(parseInt(id));
  }

  @Post()
  async create(@Body() body: any) {
    return this.tesisService.create(body);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.tesisService.update(parseInt(id), body);
  }

  @Post('avances')
  async registrarAvance(@Body() body: any) {
    return this.tesisService.registrarAvance(body);
  }

  @Get('avances/:tesisId')
  async getAvances(@Param('tesisId') tesisId: string) {
    return this.tesisService.getAvances(parseInt(tesisId));
  }

  @Put('avances/:avanceId/calificar')
  async calificarAvance(
    @Param('avanceId') avanceId: string,
    @Body() body: { calificacion: number; observaciones?: string }
  ) {
    return this.tesisService.calificarAvance(parseInt(avanceId), body.calificacion, body.observaciones);
  }

  @Post('jurados')
  async asignarJurado(@Body() body: any) {
    return this.tesisService.asignarJurado(body);
  }

  @Post('sustentar')
  async registrarSustentacion(@Body() body: any) {
    return this.tesisService.registrarSustentacion(body);
  }
}
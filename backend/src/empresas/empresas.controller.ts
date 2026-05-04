import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('empresas')
export class EmpresasController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findAll() {
    return this.prisma.empresas.findMany({
      include: {
        convenios: true,
        ofertas_practica: true
      }
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.prisma.empresas.findUnique({
      where: { id: parseInt(id) },
      include: {
        convenios: true,
        ofertas_practica: true
      }
    });
  }

  @Post()
  async create(@Body() data: any) {
    return this.prisma.empresas.create({
      data: {
        ruc: data.ruc,
        razon_social: data.razon_social,
        direccion: data.direccion,
        telefono: data.telefono,
        email_contacto: data.email_contacto
      }
    });
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: any) {
    return this.prisma.empresas.update({
      where: { id: parseInt(id) },
      data: {
        razon_social: data.razon_social,
        direccion: data.direccion,
        telefono: data.telefono,
        email_contacto: data.email_contacto
      }
    });
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.prisma.empresas.delete({
      where: { id: parseInt(id) }
    });
  }
}
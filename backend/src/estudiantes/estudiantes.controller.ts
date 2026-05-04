import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async findAll() {
    return this.prisma.estudiantes.findMany({
      include: {
        usuario: true
      }
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.prisma.estudiantes.findUnique({
      where: { id: parseInt(id) },
      include: {
        usuario: true,
        practicas: true,
        tesis: true
      }
    });
  }

  @Post()
  async create(@Body() data: any) {
    console.log('📝 Datos recibidos:', JSON.stringify(data, null, 2));
    
    try {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const email = data.email || `${data.codigo_universitario || Date.now()}@unt.edu.pe`;

      // Crear estudiante CON su usuario relacionado
      const estudiante = await this.prisma.estudiantes.create({
        data: {
          codigo_universitario: data.codigo_universitario || `COD${Date.now()}`,
          escuela: data.escuela || 'No especificada',
          semestre: parseInt(data.semestre) || 1,
          telefono: data.telefono || null,
          direccion: data.direccion || null,
          usuario: {
            create: {
              email: email,
              password_hash: hashedPassword,
              nombres: data.nombres,
              apellidos: data.apellidos,
              rol: 'estudiante',
              activo: true
            }
          }
        },
        include: {
          usuario: true
        }
      });

      console.log('✅ Estudiante creado con ID:', estudiante.id);
      console.log('✅ Usuario creado con ID:', estudiante.usuario.id);

      return {
        success: true,
        message: 'Estudiante registrado exitosamente',
        data: estudiante
      };
    } catch (error) {
      console.error('❌ Error detallado:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: any) {
    return this.prisma.estudiantes.update({
      where: { id: parseInt(id) },
      data: {
        escuela: data.escuela,
        semestre: parseInt(data.semestre),
        telefono: data.telefono,
        direccion: data.direccion
      }
    });
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    // Primero obtener el estudiante para saber el usuario_id
    const estudiante = await this.prisma.estudiantes.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (estudiante) {
      // Eliminar el estudiante
      await this.prisma.estudiantes.delete({
        where: { id: parseInt(id) }
      });
      
      // Eliminar el usuario asociado
      await this.prisma.usuarios.delete({
        where: { id: estudiante.usuario_id }
      });
    }
    
    return { success: true, message: 'Estudiante eliminado' };
  }
}
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PracticasService {
  constructor(private prisma: PrismaService) {}

  // Obtener todas las ofertas activas
  async getOfertas() {
    return this.prisma.ofertas_practica.findMany({
      where: { estado: 'activa' },
      include: {
        empresa: true,
      },
      orderBy: { created_at: 'desc' }
    });
  }

  // Obtener una oferta por ID
  async getOfertaById(id: number) {
    const oferta = await this.prisma.ofertas_practica.findUnique({
      where: { id },
      include: { empresa: true }
    });
    if (!oferta) {
      throw new NotFoundException(`Oferta con ID ${id} no encontrada`);
    }
    return oferta;
  }

  // Crear nueva oferta
  async createOferta(data: any) {
    return this.prisma.ofertas_practica.create({
      data: {
        empresa_id: data.empresaId,
        titulo: data.titulo,
        descripcion: data.descripcion,
        requisitos: data.requisitos,
        fecha_inicio: new Date(data.fechaInicio),
        fecha_fin: new Date(data.fechaFin),
        horas_requeridas: data.horasRequeridas,
        vacantes: data.vacantes || 1,  // Valor por defecto
        estado: 'activa'
      },
      include: { empresa: true }
    });
  }

  // Postular a una oferta
  async postular(data: { ofertaId: number; estudianteId: number }) {
    // Verificar si ya existe postulación
    const existing = await this.prisma.postulaciones.findFirst({
      where: {
        oferta_id: data.ofertaId,
        estudiante_id: data.estudianteId
      }
    });

    if (existing) {
      throw new BadRequestException('Ya has postulado a esta oferta');
    }

    // Verificar vacantes disponibles
    const oferta = await this.getOfertaById(data.ofertaId);
    const vacantesDisponibles = oferta.vacantes ?? 1; // Si es null, usar 1
    
    const postulacionesAceptadas = await this.prisma.postulaciones.count({
      where: {
        oferta_id: data.ofertaId,
        estado: 'aceptada'
      }
    });

    if (postulacionesAceptadas >= vacantesDisponibles) {
      throw new BadRequestException('No hay vacantes disponibles');
    }

    return this.prisma.postulaciones.create({
      data: {
        oferta_id: data.ofertaId,
        estudiante_id: data.estudianteId,
        estado: 'pendiente'
      },
      include: {
        oferta: { include: { empresa: true } }
      }
    });
  }

  // Obtener postulaciones de un estudiante
  async getPostulacionesByEstudiante(estudianteId: number) {
    return this.prisma.postulaciones.findMany({
      where: { estudiante_id: estudianteId },
      include: {
        oferta: { include: { empresa: true } }
      },
      orderBy: { fecha_postulacion: 'desc' }
    });
  }

  // Obtener prácticas de un estudiante
  async getPracticasByEstudiante(estudianteId: number) {
    return this.prisma.practicas.findMany({
      where: { estudiante_id: estudianteId },
      include: {
        oferta: { include: { empresa: true } },
        asesor_academico: { include: { usuario: true } },
        informes_practica: true
      },
      orderBy: { created_at: 'desc' }
    });
  }

  // Obtener todas las prácticas (para admin/docente)
  async getAllPracticas() {
    return this.prisma.practicas.findMany({
      include: {
        estudiante: { include: { usuario: true } },
        oferta: { include: { empresa: true } },
        asesor_academico: { include: { usuario: true } }
      },
      orderBy: { created_at: 'desc' }
    });
  }
}
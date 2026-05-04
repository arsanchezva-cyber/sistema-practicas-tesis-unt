import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TesisService {
  constructor(private prisma: PrismaService) {}

  // Obtener todas las tesis
  async findAll(estudianteId?: number) {
    const where = estudianteId ? { estudiante_id: estudianteId } : {};
    
    return this.prisma.tesis.findMany({
      where,
      include: {
        estudiante: {  // Cambiado de 'estudiantes' a 'estudiante'
          include: { usuario: true }
        },
        asesor_principal: {
          include: { usuario: true }
        },
        asesor_secundario: {
          include: { usuario: true }
        },
        avances_tesis: {
          orderBy: { fecha_entrega: 'desc' }
        },
        jurados_tesis: {
          include: {
            docente: {
              include: { usuario: true }
            }
          }
        }
      },
      orderBy: { fecha_registro: 'desc' }
    });
  }

  // Obtener una tesis por ID
  async findOne(id: number) {
    const tesis = await this.prisma.tesis.findUnique({
      where: { id },
      include: {
        estudiante: {  // Cambiado de 'estudiantes' a 'estudiante'
          include: { usuario: true }
        },
        asesor_principal: {
          include: { usuario: true }
        },
        asesor_secundario: {
          include: { usuario: true }
        },
        avances_tesis: {
          orderBy: { fecha_entrega: 'desc' }
        },
        jurados_tesis: {
          include: {
            docente: {
              include: { usuario: true }
            }
          }
        },
        actas_sustentacion: true
      }
    });

    if (!tesis) {
      throw new NotFoundException(`Tesis con ID ${id} no encontrada`);
    }
    return tesis;
  }

  // Crear nueva tesis
  async create(data: any) {
    // Verificar que el estudiante no tenga otra tesis activa
    const tesisActiva = await this.prisma.tesis.findFirst({
      where: {
        estudiante_id: data.estudianteId,
        estado: { in: ['en_desarrollo', 'sustentada'] }
      }
    });

    if (tesisActiva) {
      throw new BadRequestException('El estudiante ya tiene una tesis en curso');
    }

    return this.prisma.tesis.create({
      data: {
        titulo: data.titulo,
        resumen: data.resumen,
        estudiante_id: data.estudianteId,
        asesor_principal_id: data.asesorPrincipalId || null,
        asesor_secundario_id: data.asesorSecundarioId || null,
        fecha_inicio: new Date(),
        estado: 'en_desarrollo'
      },
      include: {
        estudiante: {  // Cambiado de 'estudiantes' a 'estudiante'
          include: { usuario: true }
        }
      }
    });
  }

  // Actualizar tesis
  async update(id: number, data: any) {
    await this.findOne(id);
    
    return this.prisma.tesis.update({
      where: { id },
      data: {
        titulo: data.titulo,
        resumen: data.resumen,
        asesor_principal_id: data.asesorPrincipalId,
        asesor_secundario_id: data.asesorSecundarioId,
        estado: data.estado
      },
      include: {
        estudiante: {  // Cambiado de 'estudiantes' a 'estudiante'
          include: { usuario: true }
        }
      }
    });
  }

  // Registrar avance de tesis
  async registrarAvance(data: any) {
    const tesis = await this.findOne(data.tesisId);
    
    if (tesis.estado !== 'en_desarrollo') {
      throw new BadRequestException('Solo se pueden registrar avances en tesis en desarrollo');
    }

    return this.prisma.avances_tesis.create({
      data: {
        tesis_id: data.tesisId,
        titulo: data.titulo,
        descripcion: data.descripcion,
        fecha_entrega: new Date(data.fechaEntrega),
        archivo_url: data.archivoUrl || null
      }
    });
  }

  // Obtener avances de una tesis
  async getAvances(tesisId: number) {
    return this.prisma.avances_tesis.findMany({
      where: { tesis_id: tesisId },
      orderBy: { fecha_entrega: 'desc' }
    });
  }

  // Calificar avance
  async calificarAvance(avanceId: number, calificacion: number, observaciones?: string) {
    const avance = await this.prisma.avances_tesis.findUnique({
      where: { id: avanceId }
    });

    if (!avance) {
      throw new NotFoundException(`Avance con ID ${avanceId} no encontrado`);
    }

    return this.prisma.avances_tesis.update({
      where: { id: avanceId },
      data: {
        calificacion,
        observaciones
      }
    });
  }

  // Asignar jurado
  async asignarJurado(data: { tesisId: number; docenteId: number; rol: string }) {
    const tesis = await this.findOne(data.tesisId);
    
    const juradosCount = await this.prisma.jurados_tesis.count({
      where: { tesis_id: data.tesisId }
    });

    if (juradosCount >= 3) {
      throw new BadRequestException('Ya se han asignado los 3 jurados');
    }

    return this.prisma.jurados_tesis.create({
      data: {
        tesis_id: data.tesisId,
        docente_id: data.docenteId,
        rol: data.rol
      },
      include: {
        docente: {
          include: { usuario: true }
        }
      }
    });
  }

  // Registrar sustentación
  async registrarSustentacion(data: { tesisId: number; fecha: Date; hora: string; lugar: string; actaUrl?: string }) {
    const tesis = await this.findOne(data.tesisId);
    
    if (tesis.estado !== 'en_desarrollo') {
      throw new BadRequestException('La tesis debe estar en desarrollo para sustentar');
    }

    await this.prisma.actas_sustentacion.create({
      data: {
        tesis_id: data.tesisId,
        fecha_sustentacion: new Date(data.fecha),
        hora: data.hora,
        lugar: data.lugar,
        url_acta_pdf: data.actaUrl
      }
    });

    return this.prisma.tesis.update({
      where: { id: data.tesisId },
      data: {
        fecha_sustentacion: new Date(data.fecha),
        estado: 'sustentada'
      }
    });
  }
}
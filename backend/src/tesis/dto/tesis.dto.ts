export class CreateTesisDto {
  titulo: string;
  resumen?: string;
  estudianteId: number;
  asesorPrincipalId?: number;
  asesorSecundarioId?: number;
}

export class RegistrarAvanceDto {
  tesisId: number;
  titulo: string;
  descripcion: string;
  fechaEntrega: string;
  archivoUrl?: string;
}

export class AsignarJuradoDto {
  tesisId: number;
  docenteId: number;
  rol: string;
}
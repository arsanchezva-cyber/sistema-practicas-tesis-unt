export class CreateTesisDto {
  titulo: string;
  resumen?: string;
  estudianteId: number;
  asesorPrincipalId?: number;
  asesorSecundarioId?: number;
}
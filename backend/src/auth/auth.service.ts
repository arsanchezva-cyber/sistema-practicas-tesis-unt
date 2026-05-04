import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: any) {
    const { email, password, nombres, apellidos, rol, codigoUniversitario, escuela } = registerDto;

    // Verificar si el usuario ya existe
    const existingUser = await this.prisma.usuarios.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const user = await this.prisma.usuarios.create({
      data: {
        email,
        password_hash: hashedPassword,
        nombres,
        apellidos,
        rol,
      },
    });

    // Si es estudiante, crear registro en tabla estudiantes
    if (rol === 'estudiante') {
      await this.prisma.estudiantes.create({
        data: {
          usuario_id: user.id,
          codigo_universitario: codigoUniversitario || 'PENDIENTE',
          escuela: escuela || 'No especificada',
          semestre: 1,
        },
      });
    }

    // Generar token
    const token = this.generateToken(user.id, user.email, user.rol);

    return {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        nombres: user.nombres,
        apellidos: user.apellidos,
        rol: user.rol,
      },
    };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.usuarios.findUnique({
      where: { email },
      include: {
        estudiantes: true,
        docentes: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const token = this.generateToken(user.id, user.email, user.rol);

    return {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        nombres: user.nombres,
        apellidos: user.apellidos,
        rol: user.rol,
      },
    };
  }

  async validateUser(userId: number) {
    return this.prisma.usuarios.findUnique({
      where: { id: userId },
      include: {
        estudiantes: true,
        docentes: true,
      },
    });
  }

  private generateToken(userId: number, email: string, role: string) {
    const payload = { sub: userId, email, role };
    return this.jwtService.sign(payload);
  }
}

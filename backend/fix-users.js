const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function fixUsers() {
  try {
    const password = 'password123';
    const hashedPassword = await bcrypt.hash(password, 10);
    
    console.log('🔑 Hash generado para:', password);
    console.log('📝 Hash:', hashedPassword);
    console.log('');
    
    // Limpiar usuarios existentes
    await prisma.$executeRaw`TRUNCATE TABLE usuarios CASCADE`;
    console.log('✅ Usuarios eliminados');
    
    // Crear usuarios nuevos
    const users = await prisma.usuarios.createMany({
      data: [
        { email: 'admin@unt.edu.pe', password_hash: hashedPassword, nombres: 'Administrador', apellidos: 'Sistema', rol: 'admin', activo: true },
        { email: 'coordinador@unt.edu.pe', password_hash: hashedPassword, nombres: 'María', apellidos: 'González', rol: 'coordinador', activo: true },
        { email: 'docente1@unt.edu.pe', password_hash: hashedPassword, nombres: 'Carlos', apellidos: 'Ramírez', rol: 'docente', activo: true },
        { email: 'estudiante1@unt.edu.pe', password_hash: hashedPassword, nombres: 'Juan', apellidos: 'Pérez', rol: 'estudiante', activo: true },
        { email: 'empresa@tecnologica.com', password_hash: hashedPassword, nombres: 'Laura', apellidos: 'Fernández', rol: 'empresa', activo: true }
      ]
    });
    
    console.log(`✅ Creados ${users.count} usuarios`);
    
    // Verificar que funcionan
    const testUser = await prisma.usuarios.findUnique({
      where: { email: 'admin@unt.edu.pe' }
    });
    
    const isValid = await bcrypt.compare('password123', testUser.password_hash);
    console.log(`🔐 Verificación de contraseña: ${isValid ? '✅ Válida' : '❌ Inválida'}`);
    
    console.log('\n📋 Credenciales funcionando:');
    console.log('   admin@unt.edu.pe / password123');
    console.log('   estudiante1@unt.edu.pe / password123');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixUsers();
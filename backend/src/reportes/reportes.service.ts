import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as fs from 'fs';
import * as path from 'path';

const PDFDocument = require('pdfkit');

@Injectable()
export class ReportesService {
  private uploadsDir: string;

  constructor(private prisma: PrismaService) {
    this.uploadsDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  // Reporte de Tesis con gráficos
  async generarReporteTesis(): Promise<string> {
    return new Promise(async (resolve, reject) => {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const filename = `reporte_tesis_${Date.now()}.pdf`;
      const filepath = path.join(this.uploadsDir, filename);
      
      const writeStream = fs.createWriteStream(filepath);
      doc.pipe(writeStream);

      // Obtener datos
      const tesis = await this.prisma.tesis.findMany({
        include: {
          estudiante: { include: { usuario: true } },
          avances_tesis: true
        }
      });

      const total = tesis.length;
      const enDesarrollo = tesis.filter(t => t.estado === 'en_desarrollo').length;
      const sustentadas = tesis.filter(t => t.estado === 'sustentada').length;
      const aprobadas = tesis.filter(t => t.estado === 'aprobada').length;
      const rechazadas = tesis.filter(t => t.estado === 'rechazada').length;

      // ============ HEADER CON LOGO ============
      doc.rect(0, 0, 612, 120).fill('#1e3a5f');
      doc.fillColor('white');
      doc.fontSize(28).font('Helvetica-Bold').text('Universidad Nacional de Trujillo', 50, 40);
      doc.fontSize(14).font('Helvetica').text('Reporte de Tesis', 50, 80);
      doc.fontSize(10).text(`Generado: ${new Date().toLocaleString()}`, 50, 100);
      
      // ============ TARJETA DE RESUMEN ============
      doc.fillColor('#f3f4f6');
      doc.rect(50, 140, 512, 80).fill();
      doc.fillColor('#1e3a5f');
      doc.fontSize(16).font('Helvetica-Bold').text('Resumen General', 70, 155);
      
      doc.fillColor('#333');
      doc.fontSize(11).font('Helvetica');
      const startY = 180;
      doc.text(`📚 Total de Tesis: ${total}`, 70, startY);
      doc.text(`🟡 En desarrollo: ${enDesarrollo}`, 250, startY);
      doc.text(`🟢 Sustentadas: ${sustentadas}`, 430, startY);
      doc.text(`✅ Aprobadas: ${aprobadas}`, 70, startY + 25);
      doc.text(`❌ Rechazadas: ${rechazadas}`, 250, startY + 25);

      // ============ GRÁFICO DE BARRAS ============
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).font('Helvetica-Bold').text('Distribución de Tesis por Estado', 50, 250);
      
      const chartX = 50;
      let chartY = 270;
      const maxBarWidth = 400;
      const barHeight = 25;
      
      const estados = [
        { nombre: 'En desarrollo', valor: enDesarrollo, color: '#f59e0b', max: total },
        { nombre: 'Sustentadas', valor: sustentadas, color: '#10b981', max: total },
        { nombre: 'Aprobadas', valor: aprobadas, color: '#3b82f6', max: total },
        { nombre: 'Rechazadas', valor: rechazadas, color: '#ef4444', max: total }
      ];

      estados.forEach(estado => {
        const barWidth = (estado.valor / total) * maxBarWidth;
        doc.fillColor('#e5e7eb');
        doc.rect(chartX, chartY, maxBarWidth, barHeight).fill();
        doc.fillColor(estado.color);
        doc.rect(chartX, chartY, barWidth || 1, barHeight).fill();
        doc.fillColor('#1f2937');
        doc.fontSize(9).font('Helvetica');
        doc.text(`${estado.nombre}: ${estado.valor} (${total > 0 ? Math.round((estado.valor/total)*100) : 0}%)`, chartX + 10, chartY + 7);
        chartY += barHeight + 5;
      });

      // ============ TABLA DE TESIS ============
      let yPos = chartY + 30;
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).font('Helvetica-Bold').text('Listado de Tesis', 50, yPos);
      yPos += 30;

      // Cabeceras
      doc.fillColor('#1e3a5f');
      doc.rect(50, yPos, 512, 22).fill();
      doc.fillColor('white');
      doc.fontSize(9).font('Helvetica-Bold');
      doc.text('N°', 60, yPos + 6);
      doc.text('Título', 95, yPos + 6);
      doc.text('Estudiante', 300, yPos + 6);
      doc.text('Estado', 420, yPos + 6);
      doc.text('Avances', 500, yPos + 6);
      
      yPos += 22;
      doc.fillColor('#333');
      doc.fontSize(8).font('Helvetica');

      tesis.slice(0, 15).forEach((t, idx) => {
        if (yPos > 720) {
          doc.addPage();
          yPos = 50;
        }
        
        // Filas alternadas
        if (idx % 2 === 0) {
          doc.fillColor('#f9fafb');
          doc.rect(50, yPos, 512, 20).fill();
        }
        
        doc.fillColor('#333');
        doc.text(`${idx + 1}`, 60, yPos + 5);
        doc.text(t.titulo?.substring(0, 50) || 'N/A', 95, yPos + 5, { width: 190 });
        doc.text(`${t.estudiante?.usuario?.nombres || 'N/A'} ${t.estudiante?.usuario?.apellidos || ''}`, 300, yPos + 5, { width: 110 });
        
        const estadoTexto = t.estado === 'en_desarrollo' ? '🟡 En desarrollo' :
                            t.estado === 'sustentada' ? '🟢 Sustentada' :
                            t.estado === 'aprobada' ? '✅ Aprobada' : '❌ Rechazada';
        doc.text(estadoTexto, 420, yPos + 5);
        doc.text(`${t.avances_tesis?.length || 0}`, 500, yPos + 5);
        yPos += 20;
      });

      doc.end();
      writeStream.on('finish', () => resolve(`/uploads/${filename}`));
      writeStream.on('error', reject);
    });
  }

  // Reporte de Prácticas
  async generarReportePracticas(fechaInicio?: Date, fechaFin?: Date): Promise<string> {
    return new Promise(async (resolve, reject) => {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const filename = `reporte_practicas_${Date.now()}.pdf`;
      const filepath = path.join(this.uploadsDir, filename);
      
      const writeStream = fs.createWriteStream(filepath);
      doc.pipe(writeStream);

      const where: any = {};
      if (fechaInicio && fechaFin) {
        where.created_at = { gte: fechaInicio, lte: fechaFin };
      }
      
      const practicas = await this.prisma.practicas.findMany({
        where,
        include: {
          estudiante: { include: { usuario: true } },
          oferta: { include: { empresa: true } },
          informes_practica: true
        }
      });

      const total = practicas.length;
      const activas = practicas.filter(p => p.estado === 'activa').length;
      const completadas = practicas.filter(p => p.estado === 'completada').length;
      const horasTotales = practicas.reduce((sum, p) => sum + (p.horas_completadas || 0), 0);
      const promedioHoras = total > 0 ? Math.round(horasTotales / total) : 0;

      // Header
      doc.rect(0, 0, 612, 120).fill('#1e3a5f');
      doc.fillColor('white');
      doc.fontSize(28).font('Helvetica-Bold').text('Universidad Nacional de Trujillo', 50, 40);
      doc.fontSize(14).text('Reporte de Prácticas Preprofesionales', 50, 80);
      doc.fontSize(10).text(`Generado: ${new Date().toLocaleString()}`, 50, 100);
      if (fechaInicio && fechaFin) {
        doc.text(`Período: ${fechaInicio.toLocaleDateString()} - ${fechaFin.toLocaleDateString()}`, 50, 115);
      }

      // Tarjeta de resumen
      doc.fillColor('#f3f4f6');
      doc.rect(50, 140, 512, 80).fill();
      doc.fillColor('#1e3a5f');
      doc.fontSize(16).font('Helvetica-Bold').text('Resumen General', 70, 155);
      
      doc.fillColor('#333');
      doc.fontSize(11);
      doc.text(`💼 Total de Prácticas: ${total}`, 70, 180);
      doc.text(`🟢 Activas: ${activas}`, 250, 180);
      doc.text(`✅ Completadas: ${completadas}`, 430, 180);
      doc.text(`⏱️ Horas totales: ${horasTotales}`, 70, 205);
      doc.text(`📊 Promedio horas: ${promedioHoras}`, 250, 205);

      // Gráfico de progreso
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).font('Helvetica-Bold').text('Progreso de Prácticas', 50, 250);
      
      const completadasPorcentaje = total > 0 ? (completadas / total) * 100 : 0;
      const activasPorcentaje = total > 0 ? (activas / total) * 100 : 0;
      
      doc.fillColor('#10b981');
      doc.rect(50, 275, (completadasPorcentaje / 100) * 400, 20).fill();
      doc.fillColor('#f59e0b');
      doc.rect(50 + (completadasPorcentaje / 100) * 400, 275, (activasPorcentaje / 100) * 400, 20).fill();
      doc.fillColor('#e5e7eb');
      doc.rect(50 + ((completadasPorcentaje + activasPorcentaje) / 100) * 400, 275, 400 - ((completadasPorcentaje + activasPorcentaje) / 100) * 400, 20).fill();
      
      doc.fillColor('#333');
      doc.fontSize(9);
      doc.text(`✅ Completadas: ${completadas} (${Math.round(completadasPorcentaje)}%)`, 50, 300);
      doc.text(`🟢 Activas: ${activas} (${Math.round(activasPorcentaje)}%)`, 200, 300);
      doc.text(`⬜ Pendientes: ${total - completadas - activas}`, 380, 300);

      // Tabla de prácticas
      let yPos = 330;
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).font('Helvetica-Bold').text('Detalle de Prácticas', 50, yPos);
      yPos += 30;

      doc.fillColor('#1e3a5f');
      doc.rect(50, yPos, 512, 22).fill();
      doc.fillColor('white');
      doc.fontSize(8).font('Helvetica-Bold');
      doc.text('N°', 60, yPos + 6);
      doc.text('Estudiante', 95, yPos + 6);
      doc.text('Empresa', 220, yPos + 6);
      doc.text('Horas', 360, yPos + 6);
      doc.text('Estado', 420, yPos + 6);
      doc.text('Informes', 500, yPos + 6);
      
      yPos += 22;
      doc.fillColor('#333');
      doc.fontSize(8);

      practicas.slice(0, 15).forEach((p, idx) => {
        if (yPos > 720) {
          doc.addPage();
          yPos = 50;
        }
        
        if (idx % 2 === 0) {
          doc.fillColor('#f9fafb');
          doc.rect(50, yPos, 512, 20).fill();
        }
        
        doc.fillColor('#333');
        doc.text(`${idx + 1}`, 60, yPos + 5);
        doc.text(`${p.estudiante?.usuario?.nombres || 'N/A'} ${p.estudiante?.usuario?.apellidos || ''}`, 95, yPos + 5, { width: 115 });
        doc.text(p.oferta?.empresa?.razon_social?.substring(0, 30) || 'N/A', 220, yPos + 5, { width: 130 });
        doc.text(`${p.horas_completadas || 0}/${p.oferta?.horas_requeridas || 0}`, 360, yPos + 5);
        
        const estadoTexto = p.estado === 'activa' ? '🟢 Activa' : p.estado === 'completada' ? '✅ Completada' : '⚪ ' + p.estado;
        doc.text(estadoTexto, 420, yPos + 5);
        doc.text(`${p.informes_practica?.length || 0}`, 500, yPos + 5);
        yPos += 20;
      });

      doc.end();
      writeStream.on('finish', () => resolve(`/uploads/${filename}`));
      writeStream.on('error', reject);
    });
  }

  // Reporte de Empresas
  async generarReporteEmpresas(): Promise<string> {
    return new Promise(async (resolve, reject) => {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const filename = `reporte_empresas_${Date.now()}.pdf`;
      const filepath = path.join(this.uploadsDir, filename);
      
      const writeStream = fs.createWriteStream(filepath);
      doc.pipe(writeStream);

      const empresas = await this.prisma.empresas.findMany({
        include: {
          convenios: true,
          ofertas_practica: true
        }
      });

      const totalConvenios = empresas.reduce((sum, e) => sum + (e.convenios?.length || 0), 0);
      const totalOfertas = empresas.reduce((sum, e) => sum + (e.ofertas_practica?.length || 0), 0);

      // Header
      doc.rect(0, 0, 612, 120).fill('#1e3a5f');
      doc.fillColor('white');
      doc.fontSize(28).text('Universidad Nacional de Trujillo', 50, 40);
      doc.fontSize(14).text('Reporte de Empresas Convenidas', 50, 80);
      doc.fontSize(10).text(`Generado: ${new Date().toLocaleString()}`, 50, 100);

      // Resumen
      doc.fillColor('#f3f4f6');
      doc.rect(50, 140, 512, 70).fill();
      doc.fillColor('#1e3a5f');
      doc.fontSize(16).text('Resumen General', 70, 155);
      doc.fillColor('#333');
      doc.fontSize(11);
      doc.text(`🏢 Total de Empresas: ${empresas.length}`, 70, 180);
      doc.text(`📄 Total de Convenios: ${totalConvenios}`, 250, 180);
      doc.text(`💼 Total de Ofertas: ${totalOfertas}`, 430, 180);

      // Tabla de empresas
      let yPos = 230;
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).text('Listado de Empresas', 50, yPos);
      yPos += 30;

      doc.fillColor('#1e3a5f');
      doc.rect(50, yPos, 512, 22).fill();
      doc.fillColor('white');
      doc.fontSize(8).font('Helvetica-Bold');
      doc.text('N°', 60, yPos + 6);
      doc.text('RUC', 95, yPos + 6);
      doc.text('Razón Social', 160, yPos + 6);
      doc.text('Contacto', 340, yPos + 6);
      doc.text('Ofertas', 440, yPos + 6);
      doc.text('Convenios', 500, yPos + 6);
      
      yPos += 22;
      doc.fillColor('#333');
      doc.fontSize(8);

      empresas.forEach((emp, idx) => {
        if (yPos > 720) {
          doc.addPage();
          yPos = 50;
        }
        
        if (idx % 2 === 0) {
          doc.fillColor('#f9fafb');
          doc.rect(50, yPos, 512, 20).fill();
        }
        
        doc.fillColor('#333');
        doc.text(`${idx + 1}`, 60, yPos + 5);
        doc.text(emp.ruc || 'N/A', 95, yPos + 5);
        doc.text(emp.razon_social?.substring(0, 35) || 'N/A', 160, yPos + 5, { width: 170 });
        doc.text(emp.email_contacto || 'N/A', 340, yPos + 5, { width: 90 });
        doc.text(`${emp.ofertas_practica?.length || 0}`, 440, yPos + 5);
        doc.text(`${emp.convenios?.length || 0}`, 500, yPos + 5);
        yPos += 20;
      });

      doc.end();
      writeStream.on('finish', () => resolve(`/uploads/${filename}`));
      writeStream.on('error', reject);
    });
  }

  // Reporte Completo del Dashboard
  async generarReporteCompleto(): Promise<string> {
    return new Promise(async (resolve, reject) => {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const filename = `reporte_completo_${Date.now()}.pdf`;
      const filepath = path.join(this.uploadsDir, filename);
      
      const writeStream = fs.createWriteStream(filepath);
      doc.pipe(writeStream);

      const [practicas, tesis, empresas, estudiantes, practicasActivas, tesisEnCurso] = await Promise.all([
        this.prisma.practicas.count(),
        this.prisma.tesis.count(),
        this.prisma.empresas.count(),
        this.prisma.estudiantes.count(),
        this.prisma.practicas.count({ where: { estado: 'activa' } }),
        this.prisma.tesis.count({ where: { estado: 'en_desarrollo' } })
      ]);

      // Header
      doc.rect(0, 0, 612, 140).fill('#1e3a5f');
      doc.fillColor('white');
      doc.fontSize(32).font('Helvetica-Bold').text('Dashboard UNT', 50, 45);
      doc.fontSize(16).font('Helvetica').text('Reporte General del Sistema', 50, 85);
      doc.fontSize(10).text(`Generado: ${new Date().toLocaleString()}`, 50, 115);

      // Tarjetas de estadísticas
      const stats = [
        { icon: '🏢', label: 'Empresas', value: empresas, color: '#3b82f6', x: 50 },
        { icon: '👨‍🎓', label: 'Estudiantes', value: estudiantes, color: '#10b981', x: 156 },
        { icon: '💼', label: 'Prácticas', value: practicas, color: '#f59e0b', x: 262 },
        { icon: '📚', label: 'Tesis', value: tesis, color: '#ef4444', x: 368 }
      ];

      stats.forEach(stat => {
        doc.fillColor('#f3f4f6');
        doc.rect(stat.x, 170, 96, 80).fill();
        doc.fillColor('#333');
        doc.fontSize(28).text(stat.icon, stat.x + 35, 180);
        doc.fontSize(10).text(stat.label, stat.x + 20, 215);
        doc.fontSize(20).font('Helvetica-Bold').text(stat.value.toString(), stat.x + 35, 225);
        doc.font('Helvetica');
      });

      // Gráfico de barras
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).font('Helvetica-Bold').text('Estadísticas del Sistema', 50, 280);
      
      const chartData = [
        { label: 'Prácticas activas', value: practicasActivas, total: practicas, color: '#3b82f6' },
        { label: 'Tesis en curso', value: tesisEnCurso, total: tesis, color: '#f59e0b' }
      ];

      let barY = 310;
      chartData.forEach(data => {
        const porcentaje = data.total > 0 ? (data.value / data.total) * 100 : 0;
        doc.fillColor('#e5e7eb');
        doc.rect(50, barY, 400, 25).fill();
        doc.fillColor(data.color);
        doc.rect(50, barY, (porcentaje / 100) * 400, 25).fill();
        doc.fillColor('#333');
        doc.fontSize(9);
        doc.text(`${data.label}: ${data.value} (${Math.round(porcentaje)}%)`, 55, barY + 7);
        barY += 35;
      });

      // Resumen adicional
      doc.fillColor('#1e3a5f');
      doc.fontSize(14).text('Resumen Ejecutivo', 50, barY + 10);
      barY += 40;
      
      doc.fillColor('#f3f4f6');
      doc.rect(50, barY, 512, 100).fill();
      doc.fillColor('#333');
      doc.fontSize(10);
      let textY = barY + 20;
      doc.text(`• El sistema cuenta con ${empresas} empresas convenidas y ${estudiantes} estudiantes activos.`, 70, textY);
      textY += 20;
      doc.text(`• Se han registrado ${practicas} prácticas profesionales, de las cuales ${practicasActivas} se encuentran activas.`, 70, textY);
      textY += 20;
      doc.text(`• Hay ${tesis} tesis en el sistema, con ${tesisEnCurso} en desarrollo actualmente.`, 70, textY);
      textY += 20;
      doc.text(`• El sistema muestra un crecimiento sostenido en la participación de empresas y estudiantes.`, 70, textY);

      doc.end();
      writeStream.on('finish', () => resolve(`/uploads/${filename}`));
      writeStream.on('error', reject);
    });
  }
}
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Download, 
  Loader2, 
  Building2, 
  BookOpen, 
  Briefcase,
  Calendar,
  TrendingUp,
  Users,
  FileCheck
} from 'lucide-react';

export default function ReportesPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [descargando, setDescargando] = useState<string | null>(null);
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('http://localhost:4000/reportes/dashboard');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Error:', error);
      setStats({
        practicasActivas: 12,
        tesisEnCurso: 8,
        conveniosActivos: 15,
        estudiantesActivos: 45,
        practicasCompletadas: 23,
        tesisAprobadas: 11
      });
    } finally {
      setLoading(false);
    }
  };

 const descargarPDF = async (tipo: string, params: string = '') => {
  setDescargando(tipo);
  try {
    const url = `http://localhost:4000/reportes/pdf/${tipo}${params}`;
    const response = await fetch(url);
    const data = await response.json();
    
    // Abrir la URL del PDF en nueva pestaña
    window.open(data.url, '_blank');
    
  } catch (error) {
    console.error('Error:', error);
    alert('Error al generar el reporte');
  } finally {
    setDescargando(null);
  }
};

  const handleDescargarConFechas = () => {
    if (!fechaInicio || !fechaFin) {
      alert('Selecciona ambas fechas');
      return;
    }
    const params = `?fechaInicio=${fechaInicio}&fechaFin=${fechaFin}`;
    descargarPDF('practicas', params);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="w-full px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reportes y Estadísticas</h1>
        <p className="text-gray-500 text-sm mt-1">Genera reportes en PDF de las diferentes áreas del sistema</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-gray-500">Prácticas Activas</CardTitle>
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{stats.practicasActivas}</p>
            <p className="text-xs text-gray-500 mt-1">+{stats.practicasCompletadas} completadas</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-gray-500">Tesis en Desarrollo</CardTitle>
              <BookOpen className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{stats.tesisEnCurso}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.tesisAprobadas} aprobadas</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm text-gray-500">Convenios Vigentes</CardTitle>
              <FileCheck className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-orange-600">{stats.conveniosActivos}</p>
            <p className="text-xs text-gray-500 mt-1">Empresas asociadas</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reporte de Prácticas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              Reporte de Prácticas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600">Fecha Inicio</label>
                <input
                  type="date"
                  value={fechaInicio}
                  onChange={(e) => setFechaInicio(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Fecha Fin</label>
                <input
                  type="date"
                  value={fechaFin}
                  onChange={(e) => setFechaFin(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={handleDescargarConFechas} 
                disabled={descargando === 'practicas'}
                className="flex-1"
              >
                {descargando === 'practicas' ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Descargar por período
              </Button>
              <Button 
                variant="outline" 
                onClick={() => descargarPDF('practicas')}
                disabled={descargando === 'practicas'}
                className="flex-1"
              >
                <FileText className="h-4 w-4 mr-2" />
                Todas
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reporte de Tesis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-600" />
              Reporte de Tesis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button 
                onClick={() => descargarPDF('tesis')}
                disabled={descargando === 'tesis'}
                className="flex-1"
              >
                {descargando === 'tesis' ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Descargar Reporte
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-4">Incluye listado de tesis, estado y avances</p>
          </CardContent>
        </Card>

        {/* Reporte de Empresas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-purple-600" />
              Reporte de Empresas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button 
                onClick={() => descargarPDF('empresas')}
                disabled={descargando === 'empresas'}
                className="flex-1"
              >
                {descargando === 'empresas' ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Descargar Reporte
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-4">Listado de empresas convenidas y sus convenios</p>
          </CardContent>
        </Card>

        {/* Reporte Completo */}
        <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="h-5 w-5" />
              Reporte General
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button 
                onClick={() => descargarPDF('completo')}
                disabled={descargando === 'completo'}
                variant="secondary"
                className="flex-1"
              >
                {descargando === 'completo' ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Descargar Dashboard Completo
              </Button>
            </div>
            <p className="text-xs text-blue-100 mt-4">Reporte ejecutivo con todas las estadísticas del sistema</p>
          </CardContent>
        </Card>
      </div>

      {/* Sección de estadísticas adicionales */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm text-center">
          <Users className="h-6 w-6 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.estudiantesActivos || 45}</p>
          <p className="text-xs text-gray-500">Estudiantes Activos</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm text-center">
          <Calendar className="h-6 w-6 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.practicasCompletadas || 23}</p>
          <p className="text-xs text-gray-500">Prácticas Completadas</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm text-center">
          <FileCheck className="h-6 w-6 text-orange-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.tesisAprobadas || 11}</p>
          <p className="text-xs text-gray-500">Tesis Aprobadas</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm text-center">
          <Building2 className="h-6 w-6 text-purple-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">{stats.conveniosActivos || 15}</p>
          <p className="text-xs text-gray-500">Convenios Activos</p>
        </div>
      </div>
    </div>
  );
}
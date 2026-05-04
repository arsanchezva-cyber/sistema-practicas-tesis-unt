'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, CheckCircle, Clock, XCircle, Loader2, FileText } from 'lucide-react';

interface Practica {
  id: number;
  horas_completadas: number;
  estado: string;
  fecha_inicio: string;
  fecha_fin: string;
  calificacion_final: number | null;
  oferta: {
    titulo: string;
    empresa: {
      razon_social: string;
    };
  };
  asesor_academico: {
    usuario: {
      nombres: string;
      apellidos: string;
    };
  };
  informes_practica: Array<{
    id: number;
    numero_informe: number;
    fecha: string;
    estado: string;
  }>;
}

export default function MisPracticasPage() {
  const [practicas, setPracticas] = useState<Practica[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id || 1;
    
    fetch(`http://localhost:4000/practicas/mis-practicas/${userId}`)
      .then(res => res.json())
      .then(data => {
        setPracticas(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setPracticas([]);
        setLoading(false);
      });
  }, []);

  const getStatusIcon = (estado: string) => {
    switch (estado) {
      case 'activa':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'completada':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'cancelada':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Briefcase className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (estado: string) => {
    switch (estado) {
      case 'activa': return 'En curso';
      case 'completada': return 'Completada';
      case 'cancelada': return 'Cancelada';
      default: return estado;
    }
  };

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'activa': return 'bg-yellow-100 text-yellow-800';
      case 'completada': return 'bg-green-100 text-green-800';
      case 'cancelada': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
        <h1 className="text-2xl font-bold text-gray-900">Mis Prácticas</h1>
        <p className="text-gray-500 text-sm mt-1">Seguimiento de tus prácticas profesionales</p>
      </div>

      {practicas.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No tienes prácticas asignadas</p>
            <p className="text-sm text-gray-400 mt-2">Postula a una oferta para comenzar</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {practicas.map((practica) => (
            <Card key={practica.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(practica.estado)}
                    <div>
                      <CardTitle className="text-xl">{practica.oferta?.titulo}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">
                        {practica.oferta?.empresa?.razon_social}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(practica.estado)}`}>
                    {getStatusText(practica.estado)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Horas completadas</p>
                    <p className="text-lg font-semibold text-gray-900">{practica.horas_completadas} / 480</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(practica.horas_completadas / 480) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Fecha inicio</p>
                    <p className="text-sm text-gray-700">
                      {practica.fecha_inicio ? new Date(practica.fecha_inicio).toLocaleDateString() : 'Pendiente'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Asesor</p>
                    <p className="text-sm text-gray-700">
                      {practica.asesor_academico?.usuario?.nombres} {practica.asesor_academico?.usuario?.apellidos}
                    </p>
                  </div>
                </div>

                {practica.informes_practica && practica.informes_practica.length > 0 && (
                  <div className="border-t pt-4 mt-2">
                    <p className="text-sm font-medium text-gray-900 mb-2">Informes presentados:</p>
                    <div className="space-y-2">
                      {practica.informes_practica.map((informe) => (
                        <div key={informe.id} className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Informe #{informe.numero_informe}</span>
                          <span className="text-gray-500">{new Date(informe.fecha).toLocaleDateString()}</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            informe.estado === 'aprobado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {informe.estado}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {practica.calificacion_final && (
                  <div className="border-t pt-4 mt-2">
                    <p className="text-sm font-medium text-gray-900">Calificación final:</p>
                    <p className="text-2xl font-bold text-blue-600">{practica.calificacion_final}/20</p>
                  </div>
                )}

                <div className="flex gap-3 mt-4">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Subir Informe
                  </Button>
                  <Button variant="outline" size="sm">Ver detalles</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
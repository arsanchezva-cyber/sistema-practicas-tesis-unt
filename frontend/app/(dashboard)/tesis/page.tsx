'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Plus, Eye, Loader2, CheckCircle, Clock } from 'lucide-react';

interface Tesis {
  id: number;
  titulo: string;
  resumen: string;
  estado: string;
  fecha_inicio: string;
  fecha_sustentacion: string | null;
  estudiantes: {
    usuario: {
      nombres: string;
      apellidos: string;
    };
  };
  asesor_principal: {
    usuario: {
      nombres: string;
      apellidos: string;
    };
  };
  avances_tesis: Array<any>;
}

export default function TesisPage() {
  const [tesis, setTesis] = useState<Tesis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id || 1;
    
    fetch(`http://localhost:4000/tesis?estudianteId=${userId}`)
      .then(res => res.json())
      .then(data => {
        setTesis(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setTesis([]);
        setLoading(false);
      });
  }, []);

  const getStatusIcon = (estado: string) => {
    switch (estado) {
      case 'en_desarrollo':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'sustentada':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'aprobada':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <BookOpen className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (estado: string) => {
    switch (estado) {
      case 'en_desarrollo': return 'En Desarrollo';
      case 'sustentada': return 'Sustentada';
      case 'aprobada': return 'Aprobada';
      case 'rechazada': return 'Rechazada';
      default: return estado;
    }
  };

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'en_desarrollo': return 'bg-yellow-100 text-yellow-800';
      case 'sustentada': return 'bg-green-100 text-green-800';
      case 'aprobada': return 'bg-blue-100 text-blue-800';
      case 'rechazada': return 'bg-red-100 text-red-800';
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mis Tesis</h1>
          <p className="text-gray-500 text-sm mt-1">Gestiona tus proyectos de tesis</p>
        </div>
        <Link href="/tesis/nueva">
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Nueva Tesis
          </Button>
        </Link>
      </div>

      {tesis.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No tienes tesis registradas</p>
            <Link href="/tesis/nueva">
              <Button variant="outline" className="mt-4">
                Registrar primera tesis
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {tesis.map((tesisItem) => (
            <Card key={tesisItem.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(tesisItem.estado)}
                    <div>
                      <CardTitle className="text-xl">{tesisItem.titulo}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">
                        Asesor: {tesisItem.asesor_principal?.usuario?.nombres} {tesisItem.asesor_principal?.usuario?.apellidos}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(tesisItem.estado)}`}>
                    {getStatusText(tesisItem.estado)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 line-clamp-2">{tesisItem.resumen}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Fecha de inicio</p>
                    <p className="text-sm text-gray-700">
                      {new Date(tesisItem.fecha_inicio).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Avances registrados</p>
                    <p className="text-sm font-semibold text-blue-600">{tesisItem.avances_tesis?.length || 0}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link href={`/tesis/avances?tesisId=${tesisItem.id}`}>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Ver Avances
                    </Button>
                  </Link>
                  {tesisItem.estado === 'en_desarrollo' && (
                    <Button variant="outline" size="sm">
                      Subir Avance
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Loader2, Calendar, Download } from 'lucide-react';

interface Avance {
  id: number;
  titulo: string;
  descripcion: string;
  fecha_entrega: string;
  calificacion: number | null;
  observaciones: string | null;
  archivo_url: string | null;
}

export default function AvancesTesisPage() {
  const searchParams = useSearchParams();
  const tesisId = searchParams.get('tesisId');
  const [avances, setAvances] = useState<Avance[]>([]);
  const [tesisTitulo, setTesisTitulo] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tesisId) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch(`http://localhost:4000/tesis/avances/${tesisId}`),
      fetch(`http://localhost:4000/tesis/${tesisId}`)
    ])
      .then(async ([avancesRes, tesisRes]) => {
        const avancesData = await avancesRes.json();
        const tesisData = await tesisRes.json();
        setAvances(Array.isArray(avancesData) ? avancesData : []);
        setTesisTitulo(tesisData.titulo || 'Tesis');
        setLoading(false);
      })
      .catch(error => {
        console.error('Error:', error);
        setAvances([]);
        setLoading(false);
      });
  }, [tesisId]);

  if (!tesisId) {
    return (
      <Card>
        <CardContent className="text-center py-12 text-red-500">
          No se especificó una tesis
        </CardContent>
      </Card>
    );
  }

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
        <h1 className="text-2xl font-bold text-gray-900">Avances de Tesis</h1>
        <p className="text-gray-500 text-sm mt-1">{tesisTitulo}</p>
      </div>

      {avances.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No hay avances registrados para esta tesis</p>
            <p className="text-sm text-gray-400 mt-2">Sube tu primer avance para dar seguimiento</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {avances.map((avance, index) => (
            <Card key={avance.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Avance #{avances.length - index}
                  </span>
                  <span className="text-sm text-gray-500">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    {new Date(avance.fecha_entrega).toLocaleDateString()}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold text-gray-900">{avance.titulo}</h3>
                <p className="text-gray-600 mt-2">{avance.descripcion}</p>
                
                {avance.calificacion !== null && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">Calificación: {avance.calificacion}/20</p>
                    {avance.observaciones && (
                      <p className="text-sm text-blue-700 mt-1">Observaciones: {avance.observaciones}</p>
                    )}
                  </div>
                )}

                {avance.archivo_url && (
                  <div className="mt-3">
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Descargar Documento
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Calendar, Users, Clock, Loader2 } from 'lucide-react';

interface Oferta {
  id: number;
  titulo: string;
  descripcion: string;
  requisitos: string;
  horas_requeridas: number;
  vacantes: number;
  fecha_inicio: string;
  fecha_fin: string;
  empresa: {
    razon_social: string;
    direccion: string;
  };
}

export default function OfertasPage() {
  const [ofertas, setOfertas] = useState<Oferta[]>([]);
  const [loading, setLoading] = useState(true);
  const [postulando, setPostulando] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState<{ type: string; text: string } | null>(null);

  useEffect(() => {
    cargarOfertas();
  }, []);

  const cargarOfertas = async () => {
    try {
      const res = await fetch('http://localhost:4000/practicas/ofertas');
      const data = await res.json();
      setOfertas(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostular = async (ofertaId: number) => {
    setPostulando(ofertaId);
    setMensaje(null);
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:4000/practicas/postular', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          ofertaId, 
          estudianteId: user.id || 1 
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje({ type: 'success', text: '¡Postulación exitosa! Revisa el estado en "Mis Prácticas"' });
        cargarOfertas();
      } else {
        setMensaje({ type: 'error', text: data.message || 'Error al postular' });
      }
    } catch (error) {
      setMensaje({ type: 'error', text: 'Error de conexión con el servidor' });
    } finally {
      setPostulando(null);
      setTimeout(() => setMensaje(null), 5000);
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
        <h1 className="text-2xl font-bold text-gray-900">Ofertas de Práctica</h1>
        <p className="text-gray-500 text-sm mt-1">Encuentra la práctica que mejor se adapte a ti</p>
      </div>

      {mensaje && (
        <div className={`p-4 rounded-lg mb-6 ${
          mensaje.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {mensaje.text}
        </div>
      )}

      {ofertas.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No hay ofertas disponibles en este momento</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ofertas.map((oferta) => (
            <Card key={oferta.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  {oferta.titulo}
                </CardTitle>
                <CardDescription>{oferta.empresa?.razon_social}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-700">{oferta.descripcion}</p>
                
                {oferta.requisitos && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Requisitos:</h4>
                    <p className="text-sm text-gray-600">{oferta.requisitos}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{oferta.horas_requeridas} horas</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{oferta.vacantes} vacantes</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Inicio: {new Date(oferta.fecha_inicio).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Fin: {new Date(oferta.fecha_fin).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={() => handlePostular(oferta.id)} 
                  className="w-full"
                  disabled={postulando === oferta.id}
                >
                  {postulando === oferta.id ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Briefcase className="h-4 w-4 mr-2" />
                  )}
                  {postulando === oferta.id ? 'Procesando...' : 'Postularme'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
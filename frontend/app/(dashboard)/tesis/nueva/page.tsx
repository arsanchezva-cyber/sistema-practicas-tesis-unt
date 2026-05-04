'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, BookOpen } from 'lucide-react';

export default function NuevaTesisPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    resumen: '',
    asesorPrincipalId: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:4000/tesis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          titulo: formData.titulo,
          resumen: formData.resumen,
          estudianteId: user.id || 1,
          asesorPrincipalId: formData.asesorPrincipalId ? parseInt(formData.asesorPrincipalId) : null
        })
      });

      if (res.ok) {
        alert('Tesis registrada exitosamente');
        router.push('/tesis');
      } else {
        const error = await res.json();
        alert(error.message || 'Error al registrar tesis');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Registrar Nueva Tesis</h1>
        <p className="text-gray-500 text-sm mt-1">Completa los datos de tu proyecto de tesis</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Datos de la Tesis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="titulo" className="text-sm font-medium">Título de la Tesis *</Label>
              <Input
                id="titulo"
                placeholder="Ej: Sistema de Recomendación para Cursos usando Machine Learning"
                value={formData.titulo}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                className="mt-1"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="resumen" className="text-sm font-medium">Resumen *</Label>
              <textarea
                id="resumen"
                placeholder="Describe brevemente el objetivo y alcance de tu tesis..."
                rows={6}
                value={formData.resumen}
                onChange={(e) => setFormData({ ...formData, resumen: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-gray-500 mt-1">Máximo 500 caracteres</p>
            </div>
            
            <div>
              <Label htmlFor="asesorPrincipalId" className="text-sm font-medium">ID del Asesor Principal (opcional)</Label>
              <Input
                id="asesorPrincipalId"
                type="number"
                placeholder="Ingresa el ID del docente asesor"
                value={formData.asesorPrincipalId}
                onChange={(e) => setFormData({ ...formData, asesorPrincipalId: e.target.value })}
                className="mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">Puedes dejarlo vacío y asignarlo después</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Nota:</strong> Una vez registrada, tu tesis será revisada por la facultad.
                Puedes subir avances periódicamente desde la sección de avances.
              </p>
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading} className="min-w-[120px]">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Registrar Tesis'}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
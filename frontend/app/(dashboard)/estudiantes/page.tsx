'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Users, Loader2, Plus, Edit, Trash2 } from 'lucide-react';

interface Estudiante {
  id: number;
  codigo_universitario: string;
  escuela: string;
  semestre: number;
  telefono: string;
  direccion: string;
  usuario: {
    nombres: string;
    apellidos: string;
    email: string;
  };
}

export default function EstudiantesPage() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    codigo_universitario: '',
    escuela: '',
    semestre: '',
    telefono: '',
    direccion: '',
    email: '',
    nombres: '',
    apellidos: ''
  });

  useEffect(() => {
    fetchEstudiantes();
  }, []);

  const fetchEstudiantes = async () => {
    try {
      const res = await fetch('http://localhost:4000/estudiantes');
      const data = await res.json();
      setEstudiantes(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error:', error);
      setEstudiantes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingId 
        ? `http://localhost:4000/estudiantes/${editingId}`
        : 'http://localhost:4000/estudiantes';
      
      const method = editingId ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          semestre: parseInt(formData.semestre)
        })
      });

      if (res.ok) {
        await fetchEstudiantes();
        setShowForm(false);
        setEditingId(null);
        setFormData({
          codigo_universitario: '',
          escuela: '',
          semestre: '',
          telefono: '',
          direccion: '',
          email: '',
          nombres: '',
          apellidos: ''
        });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (estudiante: Estudiante) => {
    setEditingId(estudiante.id);
    setFormData({
      codigo_universitario: estudiante.codigo_universitario,
      escuela: estudiante.escuela,
      semestre: estudiante.semestre.toString(),
      telefono: estudiante.telefono || '',
      direccion: estudiante.direccion || '',
      email: estudiante.usuario?.email || '',
      nombres: estudiante.usuario?.nombres || '',
      apellidos: estudiante.usuario?.apellidos || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar este estudiante?')) {
      try {
        await fetch(`http://localhost:4000/estudiantes/${id}`, {
          method: 'DELETE'
        });
        await fetchEstudiantes();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  if (loading && estudiantes.length === 0) {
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
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Estudiantes</h1>
          <p className="text-gray-500 text-sm mt-1">Administra los estudiantes del sistema</p>
        </div>
        <Button onClick={() => { setShowForm(true); setEditingId(null); }} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Estudiante
        </Button>
      </div>

      {/* Formulario */}
      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Estudiante' : 'Nuevo Estudiante'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Código Universitario</Label>
                  <Input
                    value={formData.codigo_universitario}
                    onChange={(e) => setFormData({ ...formData, codigo_universitario: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Escuela</Label>
                  <Input
                    value={formData.escuela}
                    onChange={(e) => setFormData({ ...formData, escuela: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Semestre</Label>
                  <Input
                    type="number"
                    value={formData.semestre}
                    onChange={(e) => setFormData({ ...formData, semestre: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Teléfono</Label>
                  <Input
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Dirección</Label>
                  <Input
                    value={formData.direccion}
                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Lista de estudiantes */}
      {estudiantes.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No hay estudiantes registrados</p>
            <Button variant="outline" className="mt-4" onClick={() => setShowForm(true)}>
              Registrar primer estudiante
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {estudiantes.map((estudiante) => (
            <Card key={estudiante.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    {estudiante.usuario?.nombres} {estudiante.usuario?.apellidos}
                  </span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(estudiante)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(estudiante.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Código: {estudiante.codigo_universitario}</p>
                <p className="text-sm text-gray-600">Email: {estudiante.usuario?.email}</p>
                <p className="text-sm text-gray-600">Escuela: {estudiante.escuela}</p>
                <p className="text-sm text-gray-600">Semestre: {estudiante.semestre}</p>
                {estudiante.telefono && <p className="text-sm text-gray-600">Teléfono: {estudiante.telefono}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
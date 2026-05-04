'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Eye, Clock, Loader2 } from 'lucide-react';

export default function PracticasPage() {
  const [stats, setStats] = useState({
    ofertas: 0,
    misPostulaciones: 0,
    misPracticas: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id || 1;

    Promise.all([
      fetch('http://localhost:4000/practicas/ofertas').then(res => res.json()),
      fetch(`http://localhost:4000/practicas/postulaciones/${userId}`).then(res => res.json()),
      fetch(`http://localhost:4000/practicas/mis-practicas/${userId}`).then(res => res.json())
    ]).then(([ofertas, postulaciones, practicas]) => {
      setStats({
        ofertas: Array.isArray(ofertas) ? ofertas.length : 0,
        misPostulaciones: Array.isArray(postulaciones) ? postulaciones.length : 0,
        misPracticas: Array.isArray(practicas) ? practicas.length : 0
      });
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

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
        <h1 className="text-2xl font-bold text-gray-900">Prácticas Preprofesionales</h1>
        <p className="text-gray-500 text-sm mt-1">Gestiona tus prácticas y postulaciones</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link href="/practicas/ofertas">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Ofertas Disponibles</CardTitle>
              <Briefcase className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{stats.ofertas}</p>
              <p className="text-xs text-gray-500 mt-2">Ver todas las ofertas</p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/practicas/mis-practicas">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Mis Prácticas</CardTitle>
              <Clock className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">{stats.misPracticas}</p>
              <p className="text-xs text-gray-500 mt-2">Prácticas asignadas</p>
            </CardContent>
          </Card>
        </Link>

        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <h3 className="text-sm font-medium opacity-90">Prácticas Completadas</h3>
          <p className="text-3xl font-bold mt-2">0</p>
          <p className="text-xs opacity-80 mt-2">Horas acumuladas: 0h</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Guía Rápida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-600">1. Revisa las ofertas disponibles</p>
            <p className="text-sm text-gray-600">2. Postula a las ofertas de tu interés</p>
            <p className="text-sm text-gray-600">3. Espera la confirmación del asesor</p>
            <p className="text-sm text-gray-600">4. Una vez aceptada, comienza tu práctica</p>
            <p className="text-sm text-gray-600">5. Registra tus informes mensuales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Requisitos para Prácticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-600">✔️ Estar en 7mo ciclo o superior</p>
            <p className="text-sm text-gray-600">✔️ Tener 70% de créditos aprobados</p>
            <p className="text-sm text-gray-600">✔️ No tener prácticas previas pendientes</p>
            <p className="text-sm text-gray-600">✔️ Contar con seguro de salud</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
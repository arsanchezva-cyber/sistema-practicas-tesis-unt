'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Oferta {
  id: number;
  titulo: string;
  descripcion: string;
  horas_requeridas: number;
  vacantes: number;
  empresa: {
    razon_social: string;
  };
}

export function OfertasList() {
  const [ofertas, setOfertas] = useState<Oferta[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Cargar ofertas desde el backend
    fetch('http://localhost:4000/practicas/ofertas')
      .then(res => res.json())
      .then(data => {
        setOfertas(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error:', error)
        setLoading(false)
      })
  }, [])

  const handlePostular = (ofertaId: number) => {
    const token = localStorage.getItem('token')
    fetch('http://localhost:4000/practicas/postular', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ ofertaId, estudianteId: 1 })
    })
    .then(res => res.json())
    .then(data => {
      alert('Postulación enviada!')
    })
    .catch(error => {
      console.error('Error:', error)
      alert('Error al postular')
    })
  }

  if (loading) {
    return <div className="text-center py-8">Cargando ofertas...</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {ofertas.map((oferta) => (
        <Card key={oferta.id}>
          <CardHeader>
            <CardTitle>{oferta.titulo}</CardTitle>
            <CardDescription>{oferta.empresa?.razon_social || 'Empresa'}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-2">{oferta.descripcion}</p>
            <div className="flex gap-2 mt-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{oferta.horas_requeridas} horas</span>
              <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">{oferta.vacantes} vacantes</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              onClick={() => handlePostular(oferta.id)}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Postularme
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
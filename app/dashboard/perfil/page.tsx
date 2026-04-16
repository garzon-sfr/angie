"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { obtenerNombreRol } from "@/lib/auth"

interface User {
  id: string
  nombre: string
  email: string
  cedula: string
  fechaNacimiento: string
  telefono: string
  telefonoAlternativo?: string
  direccion: string
  rol: string
}

export default function PerfilPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  function handleLogout() {
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40">
        <p>Cargando...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-muted/40 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mi Perfil</h1>
            <p className="text-muted-foreground">
              Rol: <span className="font-medium text-primary">{obtenerNombreRol(user.rol)}</span>
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Cerrar sesion
          </Button>
        </div>

        <DashboardNav rol={user.rol} />

        <Card className="shadow-lg border-primary/20">
          <CardHeader>
            <CardTitle>Datos personales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nombre</p>
                  <p className="font-medium">{user.nombre}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cedula</p>
                  <p className="font-medium">{user.cedula}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Telefono</p>
                  <p className="font-medium">{user.telefono}</p>
                </div>
                {user.telefonoAlternativo && (
                  <div>
                    <p className="text-sm text-muted-foreground">Telefono alternativo</p>
                    <p className="font-medium">{user.telefonoAlternativo}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Fecha de nacimiento</p>
                  <p className="font-medium">{user.fechaNacimiento}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Direccion</p>
                <p className="font-medium">{user.direccion}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

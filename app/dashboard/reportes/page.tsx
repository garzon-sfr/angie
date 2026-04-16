"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { tienePermiso, obtenerNombreRol } from "@/lib/auth"

interface User {
  id: string
  nombre: string
  email: string
  rol: string
}

export default function ReportesPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    if (!tienePermiso(parsedUser.rol, "reportes")) {
      router.push("/acceso-denegado")
    }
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
            <h1 className="text-2xl font-bold">Reportes</h1>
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
            <CardTitle>Reportes del sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-center py-8">
              Seccion de reportes (proximamente)
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

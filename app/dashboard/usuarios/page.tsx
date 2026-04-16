"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { tienePermiso, obtenerNombreRol, ROLES } from "@/lib/auth"

interface User {
  id: string
  nombre: string
  email: string
  cedula: string
  telefono: string
  direccion: string
  rol: string
  createdAt: string
}

export default function UsuariosPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    
    const user = JSON.parse(userData)
    setCurrentUser(user)

    // Verificar permisos
    if (!tienePermiso(user.rol, "usuarios")) {
      router.push("/acceso-denegado")
      return
    }

    fetchUsers()
  }, [router])

  async function fetchUsers() {
    try {
      const res = await fetch("/api/users")
      const data = await res.json()
      setUsers(data.users || [])
    } catch {
      console.error("Error al cargar usuarios")
    } finally {
      setLoading(false)
    }
  }

  async function handleChangeRol(userId: string, newRol: string) {
    setUpdating(userId)
    try {
      const res = await fetch(`/api/users/${userId}/rol`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rol: newRol }),
      })

      if (res.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, rol: newRol } : u))
      }
    } catch {
      console.error("Error al actualizar rol")
    } finally {
      setUpdating(null)
    }
  }

  function handleLogout() {
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!currentUser || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted/40">
        <p>Cargando...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-muted/40 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gestion de Usuarios</h1>
            <p className="text-muted-foreground">
              Rol: <span className="font-medium text-primary">{obtenerNombreRol(currentUser.rol)}</span>
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Cerrar sesion
          </Button>
        </div>

        {/* Navegacion */}
        <DashboardNav rol={currentUser.rol} />

        {/* Lista de usuarios */}
        <Card className="shadow-lg border-primary/20">
          <CardHeader>
            <CardTitle>Usuarios registrados ({users.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No hay usuarios registrados</p>
            ) : (
              <div className="space-y-4">
                {users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border"
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{user.nombre}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <p className="text-xs text-muted-foreground">Cedula: {user.cedula}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">Rol:</span>
                      {currentUser.rol === "admin" ? (
                        <select
                          value={user.rol}
                          onChange={(e) => handleChangeRol(user.id, e.target.value)}
                          disabled={updating === user.id || user.id === currentUser.id}
                          className="px-3 py-1.5 rounded-lg border bg-card text-sm disabled:opacity-50"
                        >
                          {Object.values(ROLES).map((rol) => (
                            <option key={rol.id} value={rol.id}>
                              {rol.nombre}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                          {obtenerNombreRol(user.rol)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

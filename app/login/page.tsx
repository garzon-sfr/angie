"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AuthCard } from "@/components/auth/auth-card"
import { AuthFormInput } from "@/components/auth/auth-form-input"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

// Pagina de inicio de sesion - Ruta: /login
export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Error al iniciar sesion")
        return
      }

      // Guardar usuario en localStorage (solo para pruebas)
      localStorage.setItem("user", JSON.stringify(data.user))
      router.push("/dashboard")
    } catch {
      setError("Error de conexion")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      <AuthCard
        title="Bienvenido de nuevo"
        description="Ingresa tus credenciales para acceder a tu cuenta"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-lg">
              {error}
            </div>
          )}

          <FieldGroup>
            <AuthFormInput
              id="email"
              name="email"
              label="Correo electronico"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
              required
            />
            <AuthFormInput
              id="password"
              name="password"
              label="Contrasena"
              type="password"
              placeholder="********"
              autoComplete="current-password"
              required
            />
          </FieldGroup>

          <div className="flex flex-col gap-4">
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Ingresando..." : "Iniciar sesion"}
            </Button>
            <Link
              href="/recuperar"
              className="text-center text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Olvidaste tu contrasena?
            </Link>
          </div>

          {/* Separador */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                No tienes cuenta?
              </span>
            </div>
          </div>

          <Link href="/register">
            <Button variant="outline" type="button" className="w-full">
              Crear cuenta
            </Button>
          </Link>
        </form>
      </AuthCard>
    </main>
  )
}

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AuthCard } from "@/components/auth/auth-card"
import { AuthFormInput } from "@/components/auth/auth-form-input"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

// Pagina de registro - Ruta: /register
export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (password !== confirmPassword) {
      setError("Las contrasenas no coinciden")
      setLoading(false)
      return
    }

    const userData = {
      nombre: formData.get("name") as string,
      email: formData.get("email") as string,
      password,
      cedula: formData.get("cedula") as string,
      fechaNacimiento: formData.get("birthdate") as string,
      telefono: formData.get("phone") as string,
      telefonoAlternativo: formData.get("phoneAlt") as string || undefined,
      direccion: formData.get("address") as string,
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Error al registrar")
        return
      }

      router.push("/login?registered=true")
    } catch {
      setError("Error de conexion")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-8">
      <AuthCard
        title="Crear cuenta"
        description="Completa tus datos para registrarte"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-lg">
              {error}
            </div>
          )}

          <FieldGroup>
            <AuthFormInput
              id="name"
              name="name"
              label="Nombre completo"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"
              required
            />
            <AuthFormInput
              id="cedula"
              name="cedula"
              label="Cedula"
              type="text"
              placeholder="Ej: 12345678"
              autoComplete="off"
              required
            />
            <AuthFormInput
              id="birthdate"
              name="birthdate"
              label="Fecha de nacimiento"
              type="date"
              autoComplete="bday"
              required
            />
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
              id="phone"
              name="phone"
              label="Telefono"
              type="tel"
              placeholder="Ej: 0412-1234567"
              autoComplete="tel"
              required
            />
            <AuthFormInput
              id="phoneAlt"
              name="phoneAlt"
              label="Telefono alternativo (opcional)"
              type="tel"
              placeholder="Ej: 0212-1234567"
              autoComplete="tel"
            />
            <AuthFormInput
              id="address"
              name="address"
              label="Direccion"
              type="text"
              placeholder="Tu direccion completa"
              autoComplete="street-address"
              required
            />
            <AuthFormInput
              id="password"
              name="password"
              label="Contrasena"
              type="password"
              placeholder="********"
              autoComplete="new-password"
              required
            />
            <AuthFormInput
              id="confirmPassword"
              name="confirmPassword"
              label="Confirmar contrasena"
              type="password"
              placeholder="********"
              autoComplete="new-password"
              required
            />
          </FieldGroup>

          <div className="flex flex-col gap-4">
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Registrando..." : "Registrarse"}
            </Button>
          </div>

          {/* Separador */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                Ya tienes cuenta?
              </span>
            </div>
          </div>

          <Link href="/login">
            <Button variant="outline" type="button" className="w-full">
              Ya tengo cuenta
            </Button>
          </Link>
        </form>
      </AuthCard>
    </main>
  )
}

import Link from "next/link"
import { AuthCard } from "@/components/auth/auth-card"
import { AuthFormInput } from "@/components/auth/auth-form-input"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

// Pagina de registro - Ruta: /register
export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      <AuthCard
        title="Crear cuenta"
        description="Completa tus datos para registrarte"
      >
        <form className="flex flex-col gap-6">
          <FieldGroup>
            <AuthFormInput
              id="name"
              label="Nombre completo"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"
            />
            <AuthFormInput
              id="email"
              label="Correo electronico"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
            />
            <AuthFormInput
              id="password"
              label="Contrasena"
              type="password"
              placeholder="********"
              autoComplete="new-password"
            />
            <AuthFormInput
              id="confirmPassword"
              label="Confirmar contrasena"
              type="password"
              placeholder="********"
              autoComplete="new-password"
            />
          </FieldGroup>

          <div className="flex flex-col gap-4">
            <Button type="submit" size="lg" className="w-full">
              Registrarse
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

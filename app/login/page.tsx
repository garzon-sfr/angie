import Link from "next/link"
import { AuthCard } from "@/components/auth/auth-card"
import { AuthFormInput } from "@/components/auth/auth-form-input"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

// Pagina de inicio de sesion - Ruta: /login
export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      <AuthCard
        title="Bienvenido de nuevo"
        description="Ingresa tus credenciales para acceder a tu cuenta"
      >
        <form className="flex flex-col gap-6">
          <FieldGroup>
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
              autoComplete="current-password"
            />
          </FieldGroup>

          <div className="flex flex-col gap-4">
            <Button type="submit" size="lg" className="w-full">
              Iniciar sesion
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

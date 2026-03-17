/**
 * =============================================================================
 * PÁGINA: Register (Registro de Usuario)
 * =============================================================================
 * 
 * Ruta: /register
 * 
 * Esta es la página donde los nuevos usuarios crean una cuenta.
 * Incluye:
 * - Campo para nombre completo
 * - Campo para email
 * - Campo para contraseña
 * - Campo para confirmar contraseña
 * - Botón para registrarse
 * - Enlace para ir al login si ya tienen cuenta
 * 
 * NOTA: Este es solo el formulario visual. Para que funcione de verdad,
 * necesitas agregar:
 * 1. Validación de que las contraseñas coincidan
 * 2. Lógica de registro (con Supabase, NextAuth, etc.)
 * 3. Manejo de errores (usuario ya existe, etc.)
 */

// -----------------------------------------------------------------------------
// IMPORTACIONES
// -----------------------------------------------------------------------------
import Link from "next/link"                              // Navegación entre páginas
import { AuthCard } from "@/components/auth/auth-card"    // Tarjeta contenedora
import { AuthFormInput } from "@/components/auth/auth-form-input" // Campo de formulario
import { Button } from "@/components/ui/button"           // Botón estilizado
import { FieldGroup } from "@/components/ui/field"        // Agrupa campos relacionados

// -----------------------------------------------------------------------------
// COMPONENTE DE PÁGINA
// -----------------------------------------------------------------------------
/**
 * RegisterPage - Página de registro de nuevos usuarios
 * 
 * Estructura similar a LoginPage pero con campos adicionales
 * para capturar la información necesaria para crear una cuenta.
 */
export default function RegisterPage() {
  return (
    // ==========================================================================
    // CONTENEDOR PRINCIPAL
    // ==========================================================================
    // Mismo layout que la página de login para mantener consistencia visual
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      
      {/* AuthCard: Reutilizamos el mismo componente con diferente título */}
      <AuthCard
        title="Crear cuenta"
        description="Completa tus datos para registrarte"
      >
        {/* ================================================================== */}
        {/* FORMULARIO DE REGISTRO                                             */}
        {/* ================================================================== */}
        <form className="flex flex-col gap-6">
          
          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 1: Todos los campos de entrada                          */}
          {/* ---------------------------------------------------------------- */}
          <FieldGroup>
            {/* Campo: Nombre completo */}
            {/* Es el primer campo porque es lo más personal/amigable */}
            <AuthFormInput
              id="name"
              label="Nombre completo"
              type="text"
              placeholder="Tu nombre"
              autoComplete="name"               // El navegador sugiere el nombre guardado
            />
            
            {/* Campo: Correo electrónico */}
            {/* Se usará como identificador único del usuario */}
            <AuthFormInput
              id="email"
              label="Correo electrónico"
              type="email"
              placeholder="tu@email.com"
              autoComplete="email"
            />
            
            {/* Campo: Contraseña */}
            {/* type="password" oculta lo que se escribe */}
            <AuthFormInput
              id="password"
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"       // Indica que es una contraseña NUEVA
            />
            
            {/* Campo: Confirmar contraseña */}
            {/* Sirve para verificar que el usuario no cometió un error de tipeo */}
            {/* IMPORTANTE: Debes agregar validación para comparar ambas contraseñas */}
            <AuthFormInput
              id="confirmPassword"
              label="Confirmar contraseña"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </FieldGroup>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 2: Botón de registro                                    */}
          {/* ---------------------------------------------------------------- */}
          <div className="flex flex-col gap-4">
            <Button type="submit" size="lg" className="w-full">
              Registrarse
            </Button>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 3: Separador visual                                     */}
          {/* ---------------------------------------------------------------- */}
          {/* Mismo patrón que en login para mantener consistencia */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                ¿Ya tienes cuenta?
              </span>
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 4: Enlace para ir al login                              */}
          {/* ---------------------------------------------------------------- */}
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

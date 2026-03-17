/**
 * =============================================================================
 * PÁGINA: Login (Iniciar Sesión)
 * =============================================================================
 * 
 * Ruta: /login
 * 
 * Esta es la página donde los usuarios existentes ingresan a su cuenta.
 * Incluye:
 * - Campos para email y contraseña
 * - Botón para iniciar sesión
 * - Enlace para recuperar contraseña
 * - Enlace para crear cuenta nueva
 * 
 * NOTA: Este es solo el formulario visual. Para que funcione de verdad,
 * necesitas agregar la lógica de autenticación (con Supabase, NextAuth, etc.)
 */

// -----------------------------------------------------------------------------
// IMPORTACIONES
// -----------------------------------------------------------------------------
import Link from "next/link"                              // Para navegación entre páginas
import { AuthCard } from "@/components/auth/auth-card"    // Tarjeta contenedora
import { AuthFormInput } from "@/components/auth/auth-form-input" // Campo de formulario
import { Button } from "@/components/ui/button"           // Botón estilizado
import { FieldGroup } from "@/components/ui/field"        // Agrupa campos relacionados

// -----------------------------------------------------------------------------
// COMPONENTE DE PÁGINA
// -----------------------------------------------------------------------------
/**
 * LoginPage - Página de inicio de sesión
 * 
 * En Next.js, los archivos llamados "page.tsx" dentro de /app
 * se convierten automáticamente en páginas accesibles por URL.
 * 
 * Ejemplo: /app/login/page.tsx → accesible en yoursite.com/login
 */
export default function LoginPage() {
  return (
    // ==========================================================================
    // CONTENEDOR PRINCIPAL (main)
    // ==========================================================================
    // Usamos <main> por semántica HTML (mejora SEO y accesibilidad)
    // 
    // Clases de Tailwind explicadas:
    // - flex: Activa Flexbox para centrar contenido
    // - min-h-screen: Altura mínima = toda la pantalla
    // - items-center: Centra verticalmente
    // - justify-center: Centra horizontalmente
    // - bg-muted/40: Fondo gris claro con 40% de opacidad
    // - px-4: Padding horizontal de 1rem (16px)
    // - py-12: Padding vertical de 3rem (48px)
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
      
      {/* AuthCard: Tarjeta que contiene todo el formulario */}
      <AuthCard
        title="Bienvenido de nuevo"
        description="Ingresa tus credenciales para acceder a tu cuenta"
      >
        {/* ================================================================== */}
        {/* FORMULARIO DE LOGIN                                                */}
        {/* ================================================================== */}
        {/* flex flex-col: Los elementos se apilan verticalmente */}
        {/* gap-6: Espacio de 1.5rem entre cada sección */}
        <form className="flex flex-col gap-6">
          
          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 1: Campos de entrada (email y contraseña)               */}
          {/* ---------------------------------------------------------------- */}
          {/* FieldGroup: Agrupa campos relacionados con espaciado consistente */}
          <FieldGroup>
            {/* Campo de correo electrónico */}
            <AuthFormInput
              id="email"                        // ID único del campo
              label="Correo electrónico"        // Texto de la etiqueta
              type="email"                      // Validación de email del navegador
              placeholder="tu@email.com"        // Texto de ayuda
              autoComplete="email"              // Autocompletado del navegador
            />
            
            {/* Campo de contraseña */}
            <AuthFormInput
              id="password"
              label="Contraseña"
              type="password"                   // Oculta los caracteres escritos
              placeholder="••••••••"
              autoComplete="current-password"   // Sugiere contraseña guardada
            />
          </FieldGroup>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 2: Botón de envío y enlace de recuperación              */}
          {/* ---------------------------------------------------------------- */}
          <div className="flex flex-col gap-4">
            {/* Botón principal de inicio de sesión */}
            {/* size="lg": Tamaño grande para mayor visibilidad */}
            {/* w-full: Ocupa todo el ancho disponible */}
            <Button type="submit" size="lg" className="w-full">
              Iniciar sesión
            </Button>

            {/* Enlace para recuperar contraseña */}
            {/* Estilos: texto pequeño, gris, cambia a color primario al hover */}
            <Link
              href="/forgot-password"
              className="text-center text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 3: Separador visual con texto                           */}
          {/* ---------------------------------------------------------------- */}
          {/* Esta es una técnica común para crear un separador con texto */}
          <div className="relative">
            {/* Línea horizontal que atraviesa todo el ancho */}
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            {/* Texto centrado sobre la línea */}
            <div className="relative flex justify-center text-xs uppercase">
              {/* bg-card: Fondo igual que la tarjeta para "tapar" la línea */}
              <span className="bg-card px-2 text-muted-foreground">
                ¿No tienes cuenta?
              </span>
            </div>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* SECCIÓN 4: Enlace para crear cuenta                             */}
          {/* ---------------------------------------------------------------- */}
          <Link href="/register">
            {/* variant="outline": Estilo secundario (solo borde, sin relleno) */}
            {/* type="button": Evita que se envíe el formulario al hacer click */}
            <Button variant="outline" type="button" className="w-full">
              Crear cuenta
            </Button>
          </Link>
        </form>
      </AuthCard>
    </main>
  )
}

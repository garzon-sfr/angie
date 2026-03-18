/**
 * =============================================================================
 * PÁGINA: Recuperar Contraseña
 * =============================================================================
 *
 * Ruta: /recuperar
 *
 * El usuario ingresa su correo electrónico y recibirá un enlace
 * para restablecer su contraseña.
 *
 * FLUJO:
 * 1. Usuario escribe su email y envía el formulario
 * 2. El sistema le envía un correo con un enlace de recuperación
 * 3. El usuario hace click en el enlace y establece una nueva contraseña
 *
 * NOTA: Para que el envío de correo funcione necesitas conectar un
 * proveedor de autenticación (Supabase Auth, NextAuth, Resend, etc.)
 */

// -----------------------------------------------------------------------------
// IMPORTACIONES
// -----------------------------------------------------------------------------
import Link from "next/link"                                        // Navegación entre páginas
import { AuthCard } from "@/components/auth/auth-card"              // Tarjeta contenedora del formulario
import { AuthFormInput } from "@/components/auth/auth-form-input"   // Campo de formulario reutilizable
import { Button } from "@/components/ui/button"                     // Botón estilizado

// -----------------------------------------------------------------------------
// COMPONENTE DE PÁGINA
// -----------------------------------------------------------------------------
/**
 * RecuperarPage - Página de recuperación de contraseña
 *
 * Ruta generada automáticamente por Next.js:
 * /app/recuperar/page.tsx → accesible en yoursite.com/recuperar
 */
export default function RecuperarPage() {
  return (
    // ==========================================================================
    // CONTENEDOR PRINCIPAL
    // ==========================================================================
    // - flex + items-center + justify-center: Centra el formulario en pantalla
    // - min-h-screen: Ocupa al menos toda la altura de la ventana
    // - bg-muted/40: Fondo gris suave, igual que las demás páginas de auth
    // - px-4 py-12: Espaciado interno para que no toque los bordes en móvil
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">

      {/* AuthCard: Envuelve el formulario en una tarjeta centrada con título */}
      <AuthCard
        title="Recuperar contraseña"
        description="Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña"
      >
        {/* ================================================================== */}
        {/* FORMULARIO DE RECUPERACIÓN                                         */}
        {/* ================================================================== */}
        {/* flex flex-col gap-6: Apila las secciones con espacio entre ellas  */}
        <form className="flex flex-col gap-6">

          {/* ---------------------------------------------------------------- */}
          {/* CAMPO DE CORREO ELECTRÓNICO                                      */}
          {/* ---------------------------------------------------------------- */}
          {/* Solo se necesita el email para iniciar el proceso de recuperación */}
          <AuthFormInput
            id="email"
            label="Correo electrónico"
            type="email"                    // Valida formato de email en el navegador
            placeholder="tu@email.com"
            autoComplete="email"            // El navegador sugiere emails guardados
          />

          {/* ---------------------------------------------------------------- */}
          {/* BOTÓN DE ENVÍO                                                   */}
          {/* ---------------------------------------------------------------- */}
          {/* w-full: Ocupa todo el ancho de la tarjeta */}
          {/* size="lg": Tamaño grande para mayor visibilidad y usabilidad     */}
          <Button type="submit" size="lg" className="w-full">
            Enviar enlace de recuperación
          </Button>

          {/* ---------------------------------------------------------------- */}
          {/* ENLACE DE REGRESO AL LOGIN                                       */}
          {/* ---------------------------------------------------------------- */}
          {/* Permite al usuario volver sin completar el formulario */}
          <Link href="/login">
            {/* variant="ghost": Sin borde ni fondo, estilo minimalista */}
            <Button variant="ghost" type="button" className="w-full">
              Volver al inicio de sesión
            </Button>
          </Link>

        </form>
      </AuthCard>
    </main>
  )
}

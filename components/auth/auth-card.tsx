/**
 * =============================================================================
 * COMPONENTE: AuthCard
 * =============================================================================
 * 
 * Este componente es una "tarjeta" contenedora para los formularios de
 * autenticación. Proporciona una estructura visual consistente con:
 * - Un título principal
 * - Una descripción opcional
 * - Un área para el contenido (formulario)
 * 
 * ¿Por qué usar un componente separado?
 * - Reutilización: Se usa tanto en login como en registro
 * - Consistencia: Mismo estilo en todas las páginas de auth
 * - Mantenimiento: Cambios en un solo lugar afectan a todas las páginas
 */

// -----------------------------------------------------------------------------
// IMPORTACIONES
// -----------------------------------------------------------------------------
// Importamos los componentes de Card de shadcn/ui
// Estos vienen pre-estilizados y son accesibles
import {
  Card,              // Contenedor principal de la tarjeta
  CardContent,       // Área del contenido principal
  CardDescription,   // Texto descriptivo debajo del título
  CardHeader,        // Cabecera de la tarjeta (título + descripción)
  CardTitle,         // Título principal de la tarjeta
} from "@/components/ui/card"

// -----------------------------------------------------------------------------
// INTERFAZ DE PROPIEDADES (TypeScript)
// -----------------------------------------------------------------------------
/**
 * Define las propiedades que acepta el componente
 */
interface AuthCardProps {
  title: string              // Título principal (obligatorio)
  description?: string       // Descripción debajo del título (opcional)
  children: React.ReactNode  // Contenido interno (el formulario)
}

// -----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// -----------------------------------------------------------------------------
/**
 * AuthCard - Tarjeta contenedora para formularios de autenticación
 * 
 * @param title - El título que aparece en la parte superior
 * @param description - Texto explicativo opcional debajo del título
 * @param children - El contenido interno (normalmente un formulario)
 * 
 * @example
 * <AuthCard
 *   title="Iniciar Sesión"
 *   description="Ingresa tus credenciales"
 * >
 *   <form>...</form>
 * </AuthCard>
 */
export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    // Card: Contenedor principal con sombra
    // - w-full: Ocupa todo el ancho disponible
    // - max-w-md: Pero no más de 448px (tamaño "medium")
    // - shadow-lg: Sombra grande para dar profundidad
    <Card className="w-full max-w-md shadow-lg">
      
      {/* CardHeader: Sección superior con título y descripción */}
      {/* text-center: Centra el texto horizontalmente */}
      <CardHeader className="text-center">
        
        {/* CardTitle: Título principal en tamaño grande */}
        <CardTitle className="text-2xl">{title}</CardTitle>
        
        {/* CardDescription: Solo se muestra si hay descripción */}
        {/* El operador && renderiza el componente solo si description existe */}
        {description && (
          <CardDescription className="text-base">{description}</CardDescription>
        )}
      </CardHeader>
      
      {/* CardContent: Área donde va el formulario (children) */}
      <CardContent>{children}</CardContent>
    </Card>
  )
}

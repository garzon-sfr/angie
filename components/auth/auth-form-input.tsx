/**
 * =============================================================================
 * COMPONENTE: AuthFormInput
 * =============================================================================
 * 
 * Este es un componente REUTILIZABLE para crear campos de formulario
 * en las páginas de autenticación (login, registro, etc.)
 * 
 * ¿Por qué es útil?
 * - Evita repetir código en cada campo del formulario
 * - Mantiene un estilo consistente en toda la aplicación
 * - Facilita hacer cambios globales (si cambias aquí, cambia en todos lados)
 */

"use client" // Indica que este componente se ejecuta en el navegador (cliente)

// -----------------------------------------------------------------------------
// IMPORTACIONES
// -----------------------------------------------------------------------------
import { Input } from "@/components/ui/input"           // Campo de entrada básico
import { Field, FieldLabel } from "@/components/ui/field" // Contenedor y etiqueta

// -----------------------------------------------------------------------------
// INTERFAZ DE PROPIEDADES (TypeScript)
// -----------------------------------------------------------------------------
/**
 * Define qué propiedades (props) puede recibir este componente.
 * Esto ayuda a detectar errores antes de ejecutar el código.
 */
interface AuthFormInputProps {
  id: string          // Identificador único del campo (obligatorio)
  label: string       // Texto que aparece arriba del campo (obligatorio)
  type?: string       // Tipo de input: "text", "email", "password", etc. (opcional)
  placeholder?: string // Texto de ayuda dentro del campo (opcional)
  required?: boolean  // ¿Es obligatorio llenar este campo? (opcional)
  autoComplete?: string // Ayuda al navegador a autocompletar (opcional)
}

// -----------------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// -----------------------------------------------------------------------------
/**
 * AuthFormInput - Campo de formulario para autenticación
 * 
 * @param id - Identificador único (se usa para el atributo name y htmlFor)
 * @param label - Texto de la etiqueta que describe el campo
 * @param type - Tipo de input (por defecto es "text")
 * @param placeholder - Texto de ayuda que aparece cuando el campo está vacío
 * @param required - Si es true, el campo es obligatorio (por defecto es true)
 * @param autoComplete - Valor para el atributo autocomplete del navegador
 * 
 * @example
 * // Campo de email
 * <AuthFormInput
 *   id="email"
 *   label="Correo electrónico"
 *   type="email"
 *   placeholder="tu@email.com"
 * />
 */
export function AuthFormInput({
  id,
  label,
  type = "text",       // Valor por defecto si no se especifica
  placeholder,
  required = true,     // Por defecto los campos son obligatorios
  autoComplete,
}: AuthFormInputProps) {
  return (
    // Field: Contenedor que agrupa la etiqueta y el input
    <Field>
      {/* FieldLabel: Etiqueta que describe el campo */}
      {/* htmlFor conecta la etiqueta con el input (mejora accesibilidad) */}
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      
      {/* Input: El campo de entrada donde el usuario escribe */}
      <Input
        id={id}                    // ID único para conectar con la etiqueta
        name={id}                  // Nombre del campo para enviar al servidor
        type={type}                // Tipo de campo (text, email, password, etc.)
        placeholder={placeholder}  // Texto de ayuda
        required={required}        // ¿Es obligatorio?
        autoComplete={autoComplete} // Ayuda al navegador a sugerir valores
        className="h-11"           // Altura personalizada (más alto que el default)
      />
    </Field>
  )
}

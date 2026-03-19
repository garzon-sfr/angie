"use client"

import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

interface AuthFormInputProps {
  id: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  autoComplete?: string
}

// Campo de formulario reutilizable para autenticacion
export function AuthFormInput({
  id,
  label,
  type = "text",
  placeholder,
  required = true,
  autoComplete,
}: AuthFormInputProps) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="h-11"
      />
    </Field>
  )
}

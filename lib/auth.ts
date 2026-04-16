// Utilidades de autenticacion y permisos

// Definicion de roles y sus permisos
export const ROLES = {
  admin: {
    id: "admin",
    nombre: "Administrador",
    permisos: ["dashboard", "usuarios", "configuracion", "reportes", "todo"]
  },
  usuario: {
    id: "usuario",
    nombre: "Usuario", 
    permisos: ["dashboard", "perfil"]
  },
  moderador: {
    id: "moderador",
    nombre: "Moderador",
    permisos: ["dashboard", "usuarios", "reportes"]
  }
} as const

export type RolId = keyof typeof ROLES

// Verifica si un rol tiene un permiso especifico
export function tienePermiso(rol: string, permiso: string): boolean {
  const rolData = ROLES[rol as RolId]
  if (!rolData) return false
  return rolData.permisos.includes(permiso) || rolData.permisos.includes("todo")
}

// Obtiene los permisos de un rol
export function obtenerPermisos(rol: string): string[] {
  const rolData = ROLES[rol as RolId]
  return rolData?.permisos || []
}

// Obtiene el nombre legible del rol
export function obtenerNombreRol(rol: string): string {
  const rolData = ROLES[rol as RolId]
  return rolData?.nombre || rol
}

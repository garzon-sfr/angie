"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { tienePermiso } from "@/lib/auth"
import { Home, Users, Settings, FileText, User } from "lucide-react"

interface NavItem {
  href: string
  label: string
  icon: React.ReactNode
  permiso: string
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Inicio", icon: <Home className="w-4 h-4" />, permiso: "dashboard" },
  { href: "/dashboard/perfil", label: "Mi Perfil", icon: <User className="w-4 h-4" />, permiso: "perfil" },
  { href: "/dashboard/usuarios", label: "Usuarios", icon: <Users className="w-4 h-4" />, permiso: "usuarios" },
  { href: "/dashboard/reportes", label: "Reportes", icon: <FileText className="w-4 h-4" />, permiso: "reportes" },
  { href: "/dashboard/configuracion", label: "Configuracion", icon: <Settings className="w-4 h-4" />, permiso: "configuracion" },
]

interface DashboardNavProps {
  rol: string
}

export function DashboardNav({ rol }: DashboardNavProps) {
  const pathname = usePathname()

  // Filtrar items segun permisos del rol
  const itemsPermitidos = navItems.filter(item => tienePermiso(rol, item.permiso))

  return (
    <nav className="flex flex-wrap gap-2 p-4 bg-card rounded-lg border border-primary/20 shadow-sm">
      {itemsPermitidos.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {item.icon}
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

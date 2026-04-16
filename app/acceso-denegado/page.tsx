// Pagina de acceso denegado - Ruta: /acceso-denegado
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldX } from "lucide-react"

export default function AccesoDenegadoPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-md shadow-lg text-center border-destructive/30">
        <CardHeader className="pb-2">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <ShieldX className="w-8 h-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl text-destructive">Acceso Denegado</CardTitle>
        </CardHeader>
        
        <CardContent className="flex flex-col gap-6">
          <p className="text-muted-foreground">
            No tienes permisos para acceder a esta página.
          </p>
          
          <Button asChild className="w-full">
            <Link href="/dashboard">
              Volver al Dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}

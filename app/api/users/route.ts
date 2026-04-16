import { NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

const usersFilePath = path.join(process.cwd(), "data", "users.json")

interface User {
  id: string
  nombre: string
  email: string
  password: string
  cedula: string
  fechaNacimiento: string
  telefono: string
  telefonoAlternativo?: string
  direccion: string
  rol: string
  createdAt: string
}

// GET - Obtener todos los usuarios (sin contraseñas)
export async function GET() {
  try {
    const data = await fs.readFile(usersFilePath, "utf-8")
    const { users } = JSON.parse(data)
    
    // Eliminar contraseñas antes de enviar
    const usersWithoutPassword = users.map((user: User) => {
      const { password, ...userWithoutPassword } = user
      return userWithoutPassword
    })
    
    return NextResponse.json({ users: usersWithoutPassword })
  } catch {
    return NextResponse.json({ users: [] })
  }
}

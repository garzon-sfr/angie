// API de inicio de sesion - POST /api/auth/login
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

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

interface UsersDB {
  users: User[]
}

const DB_PATH = path.join(process.cwd(), "data", "users.json")

function getUsers(): UsersDB {
  const data = fs.readFileSync(DB_PATH, "utf-8")
  return JSON.parse(data)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: "Email y contraseña son requeridos" }, { status: 400 })
    }

    const db = getUsers()
    const user = db.users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Credenciales incorrectas" }, { status: 401 })
    }

    // Retornar usuario sin password
    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({ message: "Inicio de sesion exitoso", user: userWithoutPassword }, { status: 200 })
  } catch (error) {
    console.error("Error en login:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

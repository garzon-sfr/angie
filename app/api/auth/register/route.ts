// API de registro de usuarios - POST /api/auth/register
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

function saveUsers(db: UsersDB) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2))
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { nombre, email, password, cedula, fechaNacimiento, telefono, telefonoAlternativo, direccion } = body

    // Validaciones basicas
    if (!nombre || !email || !password || !cedula || !fechaNacimiento || !telefono || !direccion) {
      return NextResponse.json({ error: "Todos los campos obligatorios son requeridos" }, { status: 400 })
    }

    const db = getUsers()

    // Verificar si el email ya existe
    if (db.users.find((u) => u.email === email)) {
      return NextResponse.json({ error: "El correo ya esta registrado" }, { status: 400 })
    }

    // Verificar si la cedula ya existe
    if (db.users.find((u) => u.cedula === cedula)) {
      return NextResponse.json({ error: "La cedula ya esta registrada" }, { status: 400 })
    }

    // Crear nuevo usuario (rol por defecto: usuario)
    const newUser: User = {
      id: crypto.randomUUID(),
      nombre,
      email,
      password, // NOTA: En produccion usar bcrypt para hashear
      cedula,
      fechaNacimiento,
      telefono,
      telefonoAlternativo: telefonoAlternativo || undefined,
      direccion,
      rol: "usuario",
      createdAt: new Date().toISOString(),
    }

    db.users.push(newUser)
    saveUsers(db)

    // Retornar usuario sin password
    const { password: _, ...userWithoutPassword } = newUser
    return NextResponse.json({ message: "Usuario registrado exitosamente", user: userWithoutPassword }, { status: 201 })
  } catch (error) {
    console.error("Error en registro:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}

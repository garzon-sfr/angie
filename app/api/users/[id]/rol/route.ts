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

// PUT - Actualizar rol de un usuario
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { rol } = await request.json()

    if (!rol || !["admin", "usuario", "moderador"].includes(rol)) {
      return NextResponse.json(
        { error: "Rol invalido" },
        { status: 400 }
      )
    }

    const data = await fs.readFile(usersFilePath, "utf-8")
    const { users } = JSON.parse(data)

    const userIndex = users.findIndex((u: User) => u.id === id)
    if (userIndex === -1) {
      return NextResponse.json(
        { error: "Usuario no encontrado" },
        { status: 404 }
      )
    }

    users[userIndex].rol = rol
    await fs.writeFile(usersFilePath, JSON.stringify({ users }, null, 2))

    const { password, ...userWithoutPassword } = users[userIndex]
    return NextResponse.json({ user: userWithoutPassword })
  } catch {
    return NextResponse.json(
      { error: "Error al actualizar rol" },
      { status: 500 }
    )
  }
}

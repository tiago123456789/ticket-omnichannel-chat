import { NextResponse } from "next/server"
import { generateToken } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    if (username === process.env.USER_EMAIL && password === process.env.USER_PASSWORD) {
      const token = await generateToken({ username })
      const response = NextResponse.json({ success: true, message: "Login successful" }, { status: 200 })

      response.cookies.set("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
        path: "/",
      })

      return response
    } else {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

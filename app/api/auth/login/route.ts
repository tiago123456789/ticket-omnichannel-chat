import { NextResponse } from "next/server"
import { generateToken } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    // Check if credentials match 'admin'
    if (username === "admin" && password === "admin") {
      // Generate JWT token
      const token = await generateToken({ username })

      // Create response with token in cookie
      const response = NextResponse.json({ success: true, message: "Login successful" }, { status: 200 })

      // Set cookie with JWT token (1 day expiration)
      response.cookies.set("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24, // 1 day in seconds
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

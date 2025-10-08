import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyToken } from "@/lib/auth"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the request is for /admin/* routes
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("auth-token")?.value

    // If no token, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    // Verify the token
    const payload = await verifyToken(token)

    // If token is invalid, redirect to login
    if (!payload) {
      const response = NextResponse.redirect(new URL("/login", request.url))
      // Clear the invalid token
      response.cookies.set("auth-token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 0,
        path: "/",
      })
      return response
    }
  }

  // If user is logged in and tries to access login page, redirect to admin
  if (pathname === "/login") {
    const token = request.cookies.get("auth-token")?.value
    if (token) {
      const payload = await verifyToken(token)
      if (payload) {
        return NextResponse.redirect(new URL("/admin", request.url))
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/api/:path*", "/admin/:path*", "/login"],
}

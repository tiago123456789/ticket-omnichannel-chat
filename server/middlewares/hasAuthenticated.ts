import { verifyToken } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default function hasAuthenticated(req: Request) {
    return async function(callback: (req: Request) => void) {
        // @ts-ignore
        const token = req.cookies.get("auth-token")?.value
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const payload = await verifyToken(token)
        if (!payload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }
        return callback(req)
    }
}

import bcrypt from 'bcryptjs'
import { createError, deleteCookie, getCookie, H3Event, setCookie } from 'h3'
import db from '~/server/database/db'

export type SafeUser = {
  id: number
  name: string
  email: string
}

function getCookieName() {
  const config = useRuntimeConfig()
  return config.sessionCookieName || 'course_manager_sid'
}

function getSessionMaxAge() {
  const config = useRuntimeConfig()
  const maxAge = Number(config.sessionMaxAgeSeconds)
  return Number.isFinite(maxAge) ? maxAge : 60 * 60 * 24 * 7
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function sanitizeUser(user: { id: number, name: string, email: string }): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email
  }
}

export function createSession(event: H3Event, userId: number): string {
  const randomValues = crypto.getRandomValues(new Uint8Array(24))
  const sessionId = Array.from(randomValues, (byte) => byte.toString(16).padStart(2, '0')).join('')

  db.prepare('INSERT INTO sessions (id, user_id) VALUES (?, ?)').run(sessionId, userId)

  setCookie(event, getCookieName(), sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: getSessionMaxAge(),
    secure: !import.meta.dev
  })

  return sessionId
}

export function destroySession(event: H3Event): void {
  const sessionId = getCookie(event, getCookieName())

  if (sessionId) {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(sessionId)
  }

  deleteCookie(event, getCookieName(), {
    path: '/'
  })
}

export function getCurrentUser(event: H3Event): SafeUser | null {
  const sessionId = getCookie(event, getCookieName())

  if (!sessionId) {
    return null
  }

  const user = db.prepare(`
      SELECT u.id, u.name, u.email
      FROM sessions s
      INNER JOIN users u ON s.user_id = u.id
      WHERE s.id = ?
    `)
    .get(sessionId) as SafeUser | undefined

  return user ?? null
}

export function requireUser(event: H3Event): SafeUser {
  const user = getCurrentUser(event)

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized'
    })
  }

  return user
}

import { createError, readBody } from 'h3'
import db from '~/server/database/db'
import { createSession, hashPassword, sanitizeUser } from '~/server/utils/auth'
import { registerSchema } from '~/server/utils/validation'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = registerSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid registration data' })
  }

  const { name, email, password } = parsed.data

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as { id: number } | undefined
  if (existing) {
    throw createError({ statusCode: 409, statusMessage: 'Email already in use' })
  }

  const passwordHash = await hashPassword(password)

  const result = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, passwordHash)

  const user = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(result.lastInsertRowid) as {
    id: number
    name: string
    email: string
  }

  createSession(event, user.id)

  return {
    user: sanitizeUser(user)
  }
})

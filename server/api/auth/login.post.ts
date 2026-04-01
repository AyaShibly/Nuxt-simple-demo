import { createError, readBody } from 'h3'
import db from '~/server/database/db'
import { createSession, sanitizeUser, verifyPassword } from '~/server/utils/auth'
import { loginSchema } from '~/server/utils/validation'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = loginSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid login data' })
  }

  const { email, password } = parsed.data

  const user = db.prepare('SELECT id, name, email, password FROM users WHERE email = ?').get(email) as
    | { id: number, name: string, email: string, password: string }
    | undefined

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  const validPassword = await verifyPassword(password, user.password)
  if (!validPassword) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  createSession(event, user.id)

  return {
    user: sanitizeUser(user)
  }
})

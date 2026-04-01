import { createError, readBody } from 'h3'
import db from '~/server/database/db'
import { requireUser } from '~/server/utils/auth'
import { courseSchema } from '~/server/utils/validation'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const body = await readBody(event)
  const parsed = courseSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid course data' })
  }

  const { title, description } = parsed.data
  const result = db.prepare('INSERT INTO courses (title, description, user_id) VALUES (?, ?, ?)').run(
    title,
    description,
    user.id
  )

  const course = db.prepare('SELECT id, title, description, user_id, created_at FROM courses WHERE id = ?').get(
    result.lastInsertRowid
  )

  return {
    course
  }
})

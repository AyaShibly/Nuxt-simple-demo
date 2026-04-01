import { createError, getRouterParam, readBody } from 'h3'
import db from '~/server/database/db'
import { requireUser } from '~/server/utils/auth'
import { courseSchema } from '~/server/utils/validation'

export default defineEventHandler(async (event) => {
  const user = requireUser(event)
  const id = Number(getRouterParam(event, 'id'))

  if (!Number.isInteger(id) || id < 1) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid course id' })
  }

  const course = db.prepare('SELECT id, user_id FROM courses WHERE id = ?').get(id) as
    | { id: number, user_id: number }
    | undefined

  if (!course) {
    throw createError({ statusCode: 404, statusMessage: 'Course not found' })
  }

  if (course.user_id !== user.id) {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  const body = await readBody(event)
  const parsed = courseSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid course data' })
  }

  const { title, description } = parsed.data
  db.prepare('UPDATE courses SET title = ?, description = ? WHERE id = ?').run(title, description, id)

  const updatedCourse = db.prepare('SELECT id, title, description, user_id, created_at FROM courses WHERE id = ?').get(id)

  return {
    course: updatedCourse
  }
})

import { createError, getRouterParam } from 'h3'
import db from '~/server/database/db'
import { requireUser } from '~/server/utils/auth'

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

  db.prepare('DELETE FROM courses WHERE id = ?').run(id)

  return {
    ok: true
  }
})

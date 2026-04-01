import { createError, getRouterParam } from 'h3'
import db from '~/server/database/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  if (!Number.isInteger(id) || id < 1) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid course id' })
  }

  const course = db.prepare(`
      SELECT c.id, c.title, c.description, c.user_id, c.created_at, u.name AS owner_name
      FROM courses c
      INNER JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `)
    .get(id)

  if (!course) {
    throw createError({ statusCode: 404, statusMessage: 'Course not found' })
  }

  return {
    course
  }
})

import db from '~/server/database/db'

export default defineEventHandler(async () => {
  const courses = db.prepare(`
      SELECT c.id, c.title, c.description, c.user_id, c.created_at, u.name AS owner_name
      FROM courses c
      INNER JOIN users u ON c.user_id = u.id
      ORDER BY c.id DESC
    `)
    .all() as Array<{
      id: number
      title: string
      description: string
      user_id: number
      created_at: string
      owner_name: string
    }>

  return {
    courses
  }
})

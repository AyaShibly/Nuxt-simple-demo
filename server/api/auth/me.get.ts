import { getCurrentUser } from '~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const user = getCurrentUser(event)

  return {
    user
  }
})

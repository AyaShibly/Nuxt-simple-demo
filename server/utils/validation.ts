import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.email().toLowerCase(),
  password: z.string().min(6).max(120)
})

export const loginSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(6).max(120)
})

export const courseSchema = z.object({
  title: z.string().min(3).max(150),
  description: z.string().min(10).max(5000)
})

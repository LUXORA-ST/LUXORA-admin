import { z } from 'zod'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .regex(emailPattern, 'Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
})

export const adminUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().min(1),
  role: z.enum(['owner', 'admin']),
})

export const adminSessionSchema = z.object({
  user: adminUserSchema,
  expiresAt: z.string().min(1),
})

export const profileFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Enter your name.')
    .max(80, 'Keep your name under 80 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .regex(emailPattern, 'Enter a valid email address.'),
})

export const changePasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password.'),
    newPassword: z
      .string()
      .min(8, 'Use at least 8 characters.')
      .max(100, 'Keep the password under 100 characters.'),
    confirmPassword: z.string().min(1, 'Confirm your new password.'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  })

export const passwordUpdateInputSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(100),
})

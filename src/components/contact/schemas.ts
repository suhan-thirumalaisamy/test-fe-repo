import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => {
        if (!value) return true
        const phoneRegex = /^[\d\s\-\+\(\)]+$/
        return phoneRegex.test(value) && value.replace(/\D/g, '').length >= 10
      },
      {
        message: 'Please enter a valid phone number',
      }
    ),
  message: z
    .string()
    .min(1, 'Message is required')
    .min(10, 'Message must be at least 10 characters'),
})

export type ContactFormData = z.infer<typeof contactSchema>

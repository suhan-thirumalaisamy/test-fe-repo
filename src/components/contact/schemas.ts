import { z } from 'zod'

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required'),
  lastName: z
    .string()
    .min(1, 'Last name is required'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email'),
  company: z
    .string()
    .min(1, 'Company name is required'),
  message: z
    .string()
    .min(1, 'Message is required')
    .min(10, 'Message must be at least 10 characters'),
  confirmation: z
    .boolean()
    .refine((val) => val === true, {
      message: 'You must confirm that you have read the Privacy Policy',
    }),
})

export type ContactFormData = z.infer<typeof contactSchema>

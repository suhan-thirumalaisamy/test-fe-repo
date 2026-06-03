import { z } from 'zod'

export const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  company: z.string().min(1, 'Company name is required'),
  help: z.string().min(10, 'Please provide more details (at least 10 characters)'),
  confirmation: z.boolean().refine((val) => val === true, {
    message: 'You must confirm that you have read the Privacy Policy',
  }),
})

export type ContactFormData = z.infer<typeof contactSchema>

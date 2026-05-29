import { z } from 'zod'

export const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(1, 'Company name is required'),
  help: z.string().min(1, 'Please tell us how we can help'),
  confirmation: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Privacy Policy',
  }),
})

export type ContactFormData = z.infer<typeof contactSchema>

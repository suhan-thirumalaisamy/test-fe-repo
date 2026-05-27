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
  helpText: z
    .string()
    .min(1, 'Please tell us how we can help'),
  privacyPolicy: z
    .boolean()
    .refine((val) => val === true, {
      message: 'You must agree to the privacy policy',
    }),
})

export type ContactFormData = z.infer<typeof contactSchema>

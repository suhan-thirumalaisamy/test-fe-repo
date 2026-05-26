import { z } from 'zod'

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  company: z
    .string()
    .min(1, 'Company is required')
    .min(2, 'Company name must be at least 2 characters'),
  helpText: z
    .string()
    .min(1, 'Message is required')
    .min(10, 'Message must be at least 10 characters'),
  privacyPolicy: z
    .boolean()
    .refine((value) => value === true, {
      message: 'You must accept the privacy policy',
    }),
})

export type ContactFormData = z.infer<typeof contactSchema>

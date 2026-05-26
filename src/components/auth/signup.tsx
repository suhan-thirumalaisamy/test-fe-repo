import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { InputField, Button } from '../design-system'
import { signupSchema, type SignupFormData } from './schemas'
import './signup.css'

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupFormData) => {
    try {
      console.log('Signup attempt:', data)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Signup successful')
    } catch (error) {
      console.error('Signup failed:', error)
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1>Create Account</h1>
        <p className="signup-subtitle">Join us today</p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            id="fullName"
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            error={errors.fullName}
            {...register('fullName')}
          />

          <InputField
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            error={errors.email}
            {...register('email')}
          />

          <InputField
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password}
            {...register('password')}
            helperText="At least 8 characters, 1 uppercase letter, and 1 number"
          />

          <InputField
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            error={errors.confirmPassword}
            {...register('confirmPassword')}
          />

          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>

        <p className="signup-login-link">
          Already have an account? <Link to="/auth/login">Login here</Link>
        </p>
      </div>
    </div>
  )
}

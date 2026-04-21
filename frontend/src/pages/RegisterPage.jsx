import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const registerSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setServerError('');
    const result = await registerUser(data.email, data.password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setServerError(result.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-page flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-accent rounded flex items-center justify-center font-bold text-page text-xl">A</div>
          <span className="text-3xl font-bold tracking-tight text-text-primary">EaseMyJob</span>
        </div>

        <div className="glass-card rounded-card p-8 w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Create an account</h2>
          
          {serverError && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded text-sm text-center">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
              <input
                type="email"
                {...register('email')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2.5 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
              <input
                type="password"
                {...register('password')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2.5 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="Min. 6 characters"
              />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Confirm Password</label>
              <input
                type="password"
                {...register('confirmPassword')}
                className="w-full bg-elevated border border-text-muted/30 text-text-primary rounded-input py-2.5 px-3 focus:outline-none focus:border-accent transition-micro"
                placeholder="Repeat password"
              />
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 bg-accent text-page rounded-input font-bold hover:opacity-90 transition-micro disabled:opacity-70 mt-6 flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-page border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="text-accent hover:underline transition-micro">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

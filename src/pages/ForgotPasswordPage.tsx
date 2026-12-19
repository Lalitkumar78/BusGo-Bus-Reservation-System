import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authService } from '../services/auth.service';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { getApiErrorMessage } from '../lib/axios';

const schema = z.object({ email: z.string().email('Please enter a valid email') });
type ForgotForm = z.infer<typeof schema>;

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ForgotForm) => {
    try {
      const result = await authService.forgotPassword(data.email);
      setSent(true);
      // Demo-only: the backend returns the raw token directly since there is no
      // real mail server configured. In production this would be emailed instead.
      if (result?.demoResetToken) {
        navigate(`/reset-password?token=${result.demoResetToken}`);
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Forgot your password?</h1>
      <p className="mt-1 text-sm text-muted dark:text-gray-400">
        Enter your account email and we'll send you a reset link.
      </p>

      {sent ? (
        <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
          If that email exists in our system, a reset link has been sent.
        </p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
          <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <Button type="submit" isLoading={isSubmitting} className="w-full">
            Send reset link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-muted dark:text-gray-400">
        <Link to="/login" className="font-medium text-primary-600 hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
}

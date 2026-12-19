import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/auth.service';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../lib/axios';

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Required'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });
type PasswordForm = z.infer<typeof passwordSchema>;

export function SettingsPage() {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>({ resolver: zodResolver(passwordSchema) });

  const onSubmit = async (data: PasswordForm) => {
    try {
      await authService.changePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed.');
      reset();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">System Settings</h1>

      <Card className="mt-4 p-6">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Admin account</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Name</p>
            <p className="text-ink dark:text-gray-100">{user?.name}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Email</p>
            <p className="text-ink dark:text-gray-100">{user?.email}</p>
          </div>
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Change password</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4">
          <Input label="Current password" type="password" {...register('currentPassword')} error={errors.currentPassword?.message} />
          <Input label="New password" type="password" {...register('newPassword')} error={errors.newPassword?.message} />
          <Input
            label="Confirm new password"
            type="password"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />
          <Button type="submit" isLoading={isSubmitting} className="self-start">
            Update password
          </Button>
        </form>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Platform info</h2>
        <p className="mt-2 text-sm text-muted dark:text-gray-400">
          BusGo Bus Reservation System — v1.0.0. Configure environment variables (MongoDB URI, JWT secrets, rate
          limits) via the backend <code className="font-mono">.env</code> file.
        </p>
      </Card>
    </div>
  );
}

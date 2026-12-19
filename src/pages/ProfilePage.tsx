import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/auth.service';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { getApiErrorMessage } from '../lib/axios';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(7).max(15).optional().or(z.literal('')),
});
type ProfileForm = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Required'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });
type PasswordForm = z.infer<typeof passwordSchema>;

export function ProfilePage() {
  const { user, refreshUser } = useAuth();

  const profileForm = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name ?? '', phone: user?.phone ?? '' },
  });

  const passwordForm = useForm<PasswordForm>({ resolver: zodResolver(passwordSchema) });

  const onProfileSubmit = async (data: ProfileForm) => {
    try {
      await authService.updateProfile({ name: data.name, phone: data.phone || undefined });
      await refreshUser();
      toast.success('Profile updated.');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const onPasswordSubmit = async (data: PasswordForm) => {
    try {
      await authService.changePassword({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password changed.');
      passwordForm.reset();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Your profile</h1>

      <Card className="mt-6 p-6">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Personal details</h2>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="mt-4 flex flex-col gap-4">
          <Input label="Full name" {...profileForm.register('name')} error={profileForm.formState.errors.name?.message} />
          <Input label="Email" value={user?.email ?? ''} disabled />
          <Input label="Phone" {...profileForm.register('phone')} error={profileForm.formState.errors.phone?.message} />
          <Button type="submit" isLoading={profileForm.formState.isSubmitting} className="self-start">
            Save changes
          </Button>
        </form>
      </Card>

      <Card className="mt-6 p-6">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Change password</h2>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="mt-4 flex flex-col gap-4">
          <Input
            label="Current password"
            type="password"
            {...passwordForm.register('currentPassword')}
            error={passwordForm.formState.errors.currentPassword?.message}
          />
          <Input
            label="New password"
            type="password"
            {...passwordForm.register('newPassword')}
            error={passwordForm.formState.errors.newPassword?.message}
          />
          <Input
            label="Confirm new password"
            type="password"
            {...passwordForm.register('confirmPassword')}
            error={passwordForm.formState.errors.confirmPassword?.message}
          />
          <Button type="submit" isLoading={passwordForm.formState.isSubmitting} className="self-start">
            Update password
          </Button>
        </form>
      </Card>
    </div>
  );
}

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../lib/axios';

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});
type AdminLoginForm = z.infer<typeof schema>;

export function AdminLoginPage() {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: AdminLoginForm) => {
    try {
      await adminLogin(data.email, data.password);
      toast.success('Welcome back, admin.');
      navigate('/admin', { replace: true });
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-900 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl dark:bg-primary-800">
        <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">BusGo Admin</h1>
        <p className="mt-1 text-sm text-muted dark:text-gray-400">Restricted access — authorized staff only.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
          <Input label="Admin email" type="email" {...register('email')} error={errors.email?.message} />
          <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
          <Button type="submit" isLoading={isSubmitting} className="w-full">
            Log in
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-muted dark:text-gray-500">
          Default seed admin credentials are printed in the backend server logs on first boot.
        </p>
      </div>
    </div>
  );
}

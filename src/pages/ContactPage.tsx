import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
type ContactForm = z.infer<typeof contactSchema>;

export function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (_data: ContactForm) => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success('Message sent! Our team will get back to you shortly.');
    reset();
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-gray-100">Contact us</h1>
      <p className="mt-2 text-muted dark:text-gray-400">Questions about a booking or partnership? Send us a message.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
        <Input label="Full name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink dark:text-gray-200">Message</label>
          <textarea
            rows={5}
            {...register('message')}
            className="focus-ring rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
          />
          {errors.message && <span className="text-xs text-red-600">{errors.message.message}</span>}
        </div>
        <Button type="submit" isLoading={isSubmitting} className="self-start">
          Send message
        </Button>
      </form>
    </div>
  );
}

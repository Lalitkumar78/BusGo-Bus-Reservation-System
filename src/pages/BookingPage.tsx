import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { bookingService } from '../services/booking.service';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { getApiErrorMessage } from '../lib/axios';

interface LocationState {
  busId: string;
  date: string;
  seats: string[];
  fare: number;
}

const passengerSchema = z.object({
  name: z.string().min(2, 'Required'),
  age: z.coerce.number().int().min(1, 'Invalid age').max(120, 'Invalid age'),
  gender: z.enum(['Male', 'Female', 'Other']),
  seatNumber: z.string(),
});

const bookingFormSchema = z.object({
  passengers: z.array(passengerSchema).min(1),
  contactEmail: z.string().email('Please enter a valid email'),
  contactPhone: z.string().min(7, 'Please enter a valid phone number').max(15),
  couponCode: z.string().optional(),
});
type BookingForm = z.infer<typeof bookingFormSchema>;

export function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const state = location.state as LocationState | null;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      passengers: state?.seats.map((seat) => ({ name: '', age: undefined, gender: 'Male', seatNumber: seat })) ?? [],
      contactEmail: user?.email ?? '',
      contactPhone: user?.phone ?? '',
      couponCode: '',
    },
  });

  const { fields } = useFieldArray({ control, name: 'passengers' });

  useEffect(() => {
    if (!state) {
      toast.error('Please search and select seats first.');
      navigate('/search');
    }
  }, [state, navigate]);

  if (!state) return null;

  const total = state.fare * state.seats.length;

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    try {
      const booking = await bookingService.create({
        bus: state.busId,
        travelDate: state.date,
        seats: state.seats,
        passengers: data.passengers,
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone,
        couponCode: data.couponCode || undefined,
      });
      navigate(`/payment/${booking._id}`, { state: { booking } });
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Passenger details</h1>
      <p className="mt-1 text-sm text-muted dark:text-gray-400">
        Booking {state.seats.length} seat(s): <span className="font-mono">{state.seats.join(', ')}</span>
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-6">
        {fields.map((field, index) => (
          <div key={field.id} className="ticket-card p-5">
            <h3 className="font-display font-semibold text-ink dark:text-gray-100">
              Passenger {index + 1} <span className="font-mono text-sm text-muted">(Seat {field.seatNumber})</span>
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <Input
                label="Full name"
                {...register(`passengers.${index}.name`)}
                error={errors.passengers?.[index]?.name?.message}
              />
              <Input
                label="Age"
                type="number"
                {...register(`passengers.${index}.age`)}
                error={errors.passengers?.[index]?.age?.message}
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink dark:text-gray-200">Gender</label>
                <select
                  {...register(`passengers.${index}.gender`)}
                  className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        <div className="ticket-card p-5">
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Contact details</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Input label="Contact email" type="email" {...register('contactEmail')} error={errors.contactEmail?.message} />
            <Input label="Contact phone" {...register('contactPhone')} error={errors.contactPhone?.message} />
          </div>
          <div className="mt-4">
            <Input label="Coupon code (optional)" placeholder="e.g. FIRST10" {...register('couponCode')} />
          </div>
        </div>

        <div className="ticket-card flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-muted dark:text-gray-400">Total for {state.seats.length} seat(s)</p>
            <p className="font-display text-2xl font-bold text-primary-600 dark:text-accent-400">₹{total}</p>
          </div>
          <Button type="submit" size="lg" isLoading={isSubmitting}>
            Proceed to payment
          </Button>
        </div>
      </form>
    </div>
  );
}

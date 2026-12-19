import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { bookingService } from '../services/booking.service';
import { paymentService } from '../services/payment.service';
import { Booking, PaymentMethod } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { FullPageSpinner } from '../components/ui/Card';
import { getApiErrorMessage } from '../lib/axios';

const methods: { value: PaymentMethod; label: string; icon: string }[] = [
  { value: 'card', label: 'Credit / Debit Card', icon: '💳' },
  { value: 'upi', label: 'UPI', icon: '📱' },
  { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
  { value: 'cash', label: 'Pay at Boarding', icon: '💵' },
];

export function PaymentPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    if (!bookingId) return;
    bookingService
      .getById(bookingId)
      .then(setBooking)
      .catch(() => toast.error('Booking not found.'))
      .finally(() => setIsLoading(false));
  }, [bookingId]);

  const handlePay = async () => {
    if (!bookingId) return;
    setIsPaying(true);
    try {
      const result = await paymentService.process({
        bookingId,
        method,
        ...(method === 'card' && { cardNumber, cardExpiry, cardCvv }),
        ...(method === 'upi' && { upiId }),
      });
      toast.success('Payment successful!');
      navigate(`/booking-success/${result.booking._id}`, { state: { booking: result.booking } });
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setIsPaying(false);
    }
  };

  if (isLoading) return <FullPageSpinner />;
  if (!booking) return <p className="p-8 text-center text-muted">Booking not found.</p>;

  if (booking.paymentStatus === 'paid') {
    navigate(`/booking-success/${booking._id}`, { state: { booking }, replace: true });
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Complete your payment</h1>

      <div className="ticket-card mt-6 flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted dark:text-gray-400">Booking ID</p>
          <p className="font-mono font-semibold">{booking.bookingId}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted dark:text-gray-400">Amount payable</p>
          <p className="font-display text-2xl font-bold text-primary-600 dark:text-accent-400">₹{booking.totalAmount}</p>
        </div>
      </div>

      <div className="ticket-card mt-6 p-5">
        <h2 className="font-display font-semibold text-ink dark:text-gray-100">Choose payment method</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-4">
          {methods.map((m) => (
            <button
              key={m.value}
              onClick={() => setMethod(m.value)}
              className={`focus-ring rounded-lg border p-3 text-center text-sm transition-colors ${
                method === m.value
                  ? 'border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-700 dark:text-white'
                  : 'border-gray-300 text-muted hover:border-primary-400 dark:border-primary-600 dark:text-gray-300'
              }`}
            >
              <div className="text-xl">{m.icon}</div>
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {method === 'card' && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <Input
                  label="Card number"
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={19}
                />
              </div>
              <Input label="Expiry (MM/YY)" placeholder="12/29" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
              <Input label="CVV" placeholder="123" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} maxLength={4} />
              <p className="col-span-3 text-xs text-muted dark:text-gray-500">
                Demo mode: use any card number. Ending in 0000 simulates a declined payment.
              </p>
            </div>
          )}
          {method === 'upi' && (
            <Input label="UPI ID" placeholder="yourname@upi" value={upiId} onChange={(e) => setUpiId(e.target.value)} />
          )}
          {method === 'netbanking' && (
            <p className="text-sm text-muted dark:text-gray-400">
              You'll be redirected to your bank's portal in a real deployment. This demo confirms instantly.
            </p>
          )}
          {method === 'cash' && (
            <p className="text-sm text-muted dark:text-gray-400">
              Reserve your seat now and pay in cash when boarding. Your seat is held until departure.
            </p>
          )}
        </div>

        <Button onClick={handlePay} isLoading={isPaying} size="lg" className="mt-6 w-full">
          Pay ₹{booking.totalAmount}
        </Button>
      </div>
    </div>
  );
}

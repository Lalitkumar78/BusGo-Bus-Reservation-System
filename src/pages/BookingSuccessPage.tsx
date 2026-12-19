import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { bookingService } from '../services/booking.service';
import { Booking } from '../types';
import { Button } from '../components/ui/Button';
import { FullPageSpinner } from '../components/ui/Card';

export function BookingSuccessPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const location = useLocation();
  const [booking, setBooking] = useState<Booking | null>((location.state as { booking?: Booking })?.booking ?? null);
  const [isLoading, setIsLoading] = useState(!booking);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (booking || !bookingId) return;
    bookingService
      .getById(bookingId)
      .then(setBooking)
      .finally(() => setIsLoading(false));
  }, [bookingId, booking]);

  const handleDownload = async () => {
    if (!bookingId) return;
    setIsDownloading(true);
    try {
      await bookingService.downloadTicket(bookingId);
    } catch {
      toast.error('Could not download ticket. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) return <FullPageSpinner />;
  if (!booking) return <p className="p-8 text-center text-muted">Booking not found.</p>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <div className="text-5xl">✅</div>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink dark:text-gray-100">Booking confirmed!</h1>
        <p className="mt-1 text-sm text-muted dark:text-gray-400">Your e-ticket is ready. Safe travels.</p>
      </div>

      <div className="ticket-card mt-8 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Booking ID</p>
            <p className="font-mono text-lg font-semibold text-ink dark:text-gray-100">{booking.bookingId}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Travel date</p>
            <p className="font-semibold text-ink dark:text-gray-100">{booking.travelDate}</p>
          </div>
        </div>

        <div className="ticket-divider my-5" />

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Bus</p>
            <p className="font-semibold text-ink dark:text-gray-100">{booking.bus.busName}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Seats</p>
            <p className="font-mono font-semibold text-ink dark:text-gray-100">{booking.seats.join(', ')}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Total paid</p>
            <p className="font-display font-bold text-primary-600 dark:text-accent-400">₹{booking.totalAmount}</p>
          </div>
        </div>

        <div className="ticket-divider my-5" />

        <p className="text-sm text-muted dark:text-gray-400">
          A confirmation with your QR ticket has been emailed to <strong>{booking.contactEmail}</strong>.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button onClick={handleDownload} isLoading={isDownloading} className="flex-1">
          Download ticket (PDF)
        </Button>
        <Link to="/dashboard" className="flex-1">
          <Button variant="outline" className="w-full">
            Go to dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}

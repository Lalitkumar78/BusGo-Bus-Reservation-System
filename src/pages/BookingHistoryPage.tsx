import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { bookingService } from '../services/booking.service';
import { Booking } from '../types';
import { Card, Badge, FullPageSpinner, EmptyState } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { getApiErrorMessage } from '../lib/axios';

const statusTone = {
  pending: 'warning',
  confirmed: 'success',
  cancelled: 'danger',
  completed: 'info',
} as const;

export function BookingHistoryPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const load = () => {
    setIsLoading(true);
    bookingService
      .myBookings()
      .then(setBookings)
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleCancel = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(id);
    try {
      await bookingService.cancel(id, 'Cancelled by customer');
      toast.success('Booking cancelled.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  };

  const handleDownload = async (id: string) => {
    setDownloadingId(id);
    try {
      await bookingService.downloadTicket(id);
    } catch {
      toast.error('Ticket not available yet.');
    } finally {
      setDownloadingId(null);
    }
  };

  if (isLoading) return <FullPageSpinner />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Booking history</h1>

      <div className="mt-6 flex flex-col gap-4">
        {bookings.length === 0 ? (
          <EmptyState title="No bookings yet" description="Your booked trips will show up here." />
        ) : (
          bookings.map((b) => (
            <Card key={b._id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-sm text-muted dark:text-gray-400">{b.bookingId}</p>
                    <Badge tone={statusTone[b.status]}>{b.status}</Badge>
                    <Badge tone={b.paymentStatus === 'paid' ? 'success' : 'neutral'}>{b.paymentStatus}</Badge>
                  </div>
                  <p className="mt-1 font-display font-semibold text-ink dark:text-gray-100">
                    {b.route.source} → {b.route.destination}
                  </p>
                  <p className="text-sm text-muted dark:text-gray-400">
                    {b.travelDate} · {b.bus.busName} · Seats <span className="font-mono">{b.seats.join(', ')}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-primary-600 dark:text-accent-400">₹{b.totalAmount}</p>
                </div>
              </div>

              <div className="ticket-divider mt-4 flex flex-wrap gap-3 pt-4">
                {b.paymentStatus === 'paid' && (
                  <Button size="sm" variant="outline" isLoading={downloadingId === b._id} onClick={() => handleDownload(b._id)}>
                    Download ticket
                  </Button>
                )}
                {(b.status === 'pending' || b.status === 'confirmed') && (
                  <Button
                    size="sm"
                    variant="danger"
                    isLoading={cancellingId === b._id}
                    onClick={() => handleCancel(b._id)}
                  >
                    Cancel booking
                  </Button>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

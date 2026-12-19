import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { bookingService } from '../../services/booking.service';
import { Booking } from '../../types';
import { Card, Badge, FullPageSpinner, EmptyState } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../lib/axios';

const statusTone = {
  pending: 'warning',
  confirmed: 'success',
  cancelled: 'danger',
  completed: 'info',
} as const;

const statuses = ['', 'pending', 'confirmed', 'cancelled', 'completed'];

export function ManageBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const load = () => {
    setIsLoading(true);
    bookingService
      .listAll({ status: status || undefined, limit: 100 })
      .then((res) => setBookings(res.data))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, [status]);

  const handleCancel = async (id: string) => {
    if (!confirm('Cancel this booking on behalf of the customer?')) return;
    setCancellingId(id);
    try {
      await bookingService.cancel(id, 'Cancelled by admin');
      toast.success('Booking cancelled.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Manage Bookings</h1>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All statuses'}
            </option>
          ))}
        </select>
      </div>

      <Card className="mt-4 overflow-x-auto p-0">
        {isLoading ? (
          <FullPageSpinner />
        ) : bookings.length === 0 ? (
          <EmptyState title="No bookings found" />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs text-muted dark:bg-primary-900 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="border-t border-gray-100 dark:border-primary-700">
                  <td className="px-4 py-3 font-mono text-xs text-muted dark:text-gray-400">{b.bookingId}</td>
                  <td className="px-4 py-3 text-ink dark:text-gray-100">
                    {typeof b.user === 'object' ? b.user.name : '—'}
                  </td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">
                    {b.route.source} → {b.route.destination}
                  </td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">{b.travelDate}</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">₹{b.totalAmount}</td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone[b.status]}>{b.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {(b.status === 'pending' || b.status === 'confirmed') && (
                      <Button size="sm" variant="danger" isLoading={cancellingId === b._id} onClick={() => handleCancel(b._id)}>
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

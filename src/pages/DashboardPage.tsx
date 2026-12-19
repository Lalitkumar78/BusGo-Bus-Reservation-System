import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bookingService } from '../services/booking.service';
import { Booking } from '../types';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, FullPageSpinner, EmptyState } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const statusTone = {
  pending: 'warning',
  confirmed: 'success',
  cancelled: 'danger',
  completed: 'info',
} as const;

export function DashboardPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    bookingService
      .myBookings()
      .then(setBookings)
      .finally(() => setIsLoading(false));
  }, []);

  const upcoming = bookings.filter((b) => b.status === 'confirmed' && new Date(b.travelDate) >= new Date(new Date().toDateString()));

  if (isLoading) return <FullPageSpinner />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Welcome back, {user?.name.split(' ')[0]}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-xs text-muted dark:text-gray-400">Total bookings</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">{bookings.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted dark:text-gray-400">Upcoming trips</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">{upcoming.length}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted dark:text-gray-400">Total spent</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">
            ₹{bookings.filter((b) => b.paymentStatus === 'paid').reduce((sum, b) => sum + b.totalAmount, 0)}
          </p>
        </Card>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-ink dark:text-gray-100">Upcoming trips</h2>
        <Link to="/history">
          <Button size="sm" variant="ghost">
            View all bookings →
          </Button>
        </Link>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {upcoming.length === 0 ? (
          <EmptyState title="No upcoming trips" description="Search for a bus to plan your next journey." />
        ) : (
          upcoming.slice(0, 5).map((b) => (
            <Card key={b._id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-semibold text-ink dark:text-gray-100">
                  {b.route.source} → {b.route.destination}
                </p>
                <p className="text-sm text-muted dark:text-gray-400">
                  {b.travelDate} · Seats {b.seats.join(', ')} · {b.bus.busName}
                </p>
              </div>
              <Badge tone={statusTone[b.status]}>{b.status}</Badge>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

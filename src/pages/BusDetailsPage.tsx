import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { busService, SeatAvailability } from '../services/bus.service';
import { Bus } from '../types';
import { SeatMap } from '../components/SeatMap';
import { Button } from '../components/ui/Button';
import { Badge, FullPageSpinner } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export function BusDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const date = searchParams.get('date') ?? new Date().toISOString().slice(0, 10);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [bus, setBus] = useState<Bus | null>(null);
  const [seatData, setSeatData] = useState<SeatAvailability | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setIsLoading(true);
    Promise.all([busService.getById(id), busService.getSeatAvailability(id, date)])
      .then(([busRes, seatRes]) => {
        setBus(busRes);
        setSeatData(seatRes);
      })
      .catch(() => toast.error('Could not load bus details.'))
      .finally(() => setIsLoading(false));
  }, [id, date]);

  const toggleSeat = (seat: string) => {
    setSelectedSeats((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]));
  };

  const handleContinue = () => {
    if (!user) {
      toast.error('Please log in to continue booking.');
      navigate('/login', { state: { from: { pathname: `/bus/${id}?date=${date}` } } });
      return;
    }
    if (selectedSeats.length === 0) {
      toast.error('Select at least one seat to continue.');
      return;
    }
    navigate(`/booking`, {
      state: { busId: id, date, seats: selectedSeats, fare: bus?.fare ?? 0 },
    });
  };

  if (isLoading) return <FullPageSpinner />;
  if (!bus || !seatData) return <p className="p-8 text-center text-muted">Bus not found.</p>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="ticket-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">{bus.busName}</h1>
            <p className="font-mono text-sm text-muted dark:text-gray-400">{bus.busNumber}</p>
          </div>
          <Badge tone="info">{bus.busType}</Badge>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Departure</p>
            <p className="font-mono text-lg font-semibold">{bus.departureTime} · {bus.route.source}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Arrival</p>
            <p className="font-mono text-lg font-semibold">{bus.arrivalTime} · {bus.route.destination}</p>
          </div>
          <div>
            <p className="text-xs text-muted dark:text-gray-400">Duration</p>
            <p className="font-mono text-lg font-semibold">
              {Math.floor(bus.route.durationMinutes / 60)}h {bus.route.durationMinutes % 60}m
            </p>
          </div>
        </div>

        {bus.amenities.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {bus.amenities.map((a) => (
              <span key={a} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-muted dark:bg-primary-700 dark:text-gray-300">
                {a}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="ticket-card mt-6 p-6">
        <h2 className="font-display text-lg font-semibold text-ink dark:text-gray-100">Select your seats</h2>
        <div className="mt-4">
          <SeatMap
            seatLayout={seatData.seatLayout}
            bookedSeats={seatData.bookedSeats}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeat}
          />
        </div>

        <div className="ticket-divider mt-6 flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted dark:text-gray-400">
              {selectedSeats.length} seat(s) selected: <span className="font-mono">{selectedSeats.join(', ') || '—'}</span>
            </p>
            <p className="font-display text-xl font-bold text-primary-600 dark:text-accent-400">
              ₹{bus.fare * selectedSeats.length} total
            </p>
          </div>
          <Button onClick={handleContinue} disabled={selectedSeats.length === 0}>
            Continue to passenger details
          </Button>
        </div>
      </div>
    </div>
  );
}

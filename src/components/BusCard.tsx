import { Link } from 'react-router-dom';
import { Bus } from '../types';
import { Badge } from './ui/Card';
import { Button } from './ui/Button';

export function BusCard({ bus, travelDate }: { bus: Bus; travelDate: string }) {
  const seatsLeft = bus.availableSeatsCount ?? bus.totalSeats;
  const isFillingFast = seatsLeft > 0 && seatsLeft <= 8;

  return (
    <div className="ticket-card overflow-hidden">
      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-semibold text-ink dark:text-gray-100">{bus.busName}</h3>
            <Badge tone="info">{bus.busType}</Badge>
            <span className="font-mono text-xs text-muted dark:text-gray-400">{bus.busNumber}</span>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <div>
              <p className="font-mono text-lg font-semibold text-ink dark:text-gray-100">{bus.departureTime}</p>
              <p className="text-xs text-muted dark:text-gray-400">{bus.route.source}</p>
            </div>
            <div className="flex flex-1 flex-col items-center px-2">
              <span className="text-xs text-muted dark:text-gray-400">
                {Math.floor(bus.route.durationMinutes / 60)}h {bus.route.durationMinutes % 60}m
              </span>
              <div className="my-1 h-px w-full bg-line" />
              <span className="text-xs text-muted dark:text-gray-400">
                {bus.route.stops.length > 0 ? `${bus.route.stops.length} stop(s)` : 'Non-stop'}
              </span>
            </div>
            <div>
              <p className="font-mono text-lg font-semibold text-ink dark:text-gray-100">{bus.arrivalTime}</p>
              <p className="text-xs text-muted dark:text-gray-400">{bus.route.destination}</p>
            </div>
          </div>

          {bus.amenities.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {bus.amenities.map((a) => (
                <span key={a} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-muted dark:bg-primary-700 dark:text-gray-300">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="ticket-divider pt-4 text-right sm:border-t-0 sm:pt-0 sm:pl-4 sm:border-l-2 sm:border-dashed sm:border-line">
          <p className="font-display text-2xl font-bold text-primary-600 dark:text-accent-400">₹{bus.fare}</p>
          <p className="text-xs text-muted dark:text-gray-400">per seat</p>
          {seatsLeft === 0 ? (
            <Badge tone="danger">Sold out</Badge>
          ) : isFillingFast ? (
            <p className="mt-1 text-xs font-medium text-amber-600">Only {seatsLeft} left</p>
          ) : (
            <p className="mt-1 text-xs text-muted dark:text-gray-400">{seatsLeft} seats left</p>
          )}
          <Link to={`/bus/${bus._id}?date=${travelDate}`} className="mt-3 block">
            <Button size="sm" className="w-full" disabled={seatsLeft === 0}>
              {seatsLeft === 0 ? 'Sold out' : 'Select seats'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

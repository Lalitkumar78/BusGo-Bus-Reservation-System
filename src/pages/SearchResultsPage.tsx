import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { busService } from '../services/bus.service';
import { Bus } from '../types';
import { BusCard } from '../components/BusCard';
import { BusSearchForm } from '../components/BusSearchForm';
import { FullPageSpinner, EmptyState } from '../components/ui/Card';

const busTypes = ['AC Seater', 'Non-AC Seater', 'AC Sleeper', 'Non-AC Sleeper', 'Semi Sleeper', 'Luxury'];

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const source = searchParams.get('source') ?? '';
  const destination = searchParams.get('destination') ?? '';
  const date = searchParams.get('date') ?? '';

  const [buses, setBuses] = useState<Bus[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [busType, setBusType] = useState('');
  const [sortBy, setSortBy] = useState('departure_early');

  useEffect(() => {
    if (!source || !destination || !date) return;
    setIsLoading(true);
    setError('');
    busService
      .search({ source, destination, date, busType: busType || undefined, sortBy })
      .then((res) => setBuses(res.data))
      .catch(() => setError('Could not load buses. Please try again.'))
      .finally(() => setIsLoading(false));
  }, [source, destination, date, busType, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <BusSearchForm />

      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">
          {source} → {destination} <span className="text-sm font-normal text-muted dark:text-gray-400">on {date}</span>
        </h1>

        <div className="flex gap-3">
          <select
            value={busType}
            onChange={(e) => setBusType(e.target.value)}
            className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
          >
            <option value="">All bus types</option>
            {busTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
          >
            <option value="departure_early">Earliest departure</option>
            <option value="departure_late">Latest departure</option>
            <option value="price_low">Lowest price</option>
            <option value="price_high">Highest price</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {isLoading ? (
          <FullPageSpinner />
        ) : error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : buses.length === 0 ? (
          <EmptyState title="No buses found" description="Try a different date, route, or bus type." />
        ) : (
          buses.map((bus) => <BusCard key={bus._id} bus={bus} travelDate={date} />)
        )}
      </div>
    </div>
  );
}

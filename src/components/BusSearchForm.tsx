import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { routeService } from '../services/route.service';
import { Button } from './ui/Button';

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function BusSearchForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [cities, setCities] = useState<string[]>([]);
  const [source, setSource] = useState(searchParams.get('source') ?? '');
  const [destination, setDestination] = useState(searchParams.get('destination') ?? '');
  const [date, setDate] = useState(searchParams.get('date') ?? todayISO());
  const [error, setError] = useState('');

  useEffect(() => {
    routeService.listCities().then(setCities).catch(() => setCities([]));
  }, []);

  const swapCities = () => {
    setSource(destination);
    setDestination(source);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!source || !destination) {
      setError('Please select both source and destination.');
      return;
    }
    if (source === destination) {
      setError('Source and destination cannot be the same.');
      return;
    }
    setError('');
    const params = new URLSearchParams({ source, destination, date });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="ticket-card grid gap-4 p-5 sm:grid-cols-4 sm:items-end">
      <div className="flex flex-col gap-1.5 sm:col-span-1">
        <label className="text-sm font-medium text-ink dark:text-gray-200">From</label>
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
        >
          <option value="">Select city</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-center sm:col-span-0">
        <button
          type="button"
          onClick={swapCities}
          aria-label="Swap source and destination"
          className="focus-ring hidden h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-muted hover:text-primary-600 sm:flex dark:border-primary-600"
        >
          ⇄
        </button>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-1">
        <label className="text-sm font-medium text-ink dark:text-gray-200">To</label>
        <select
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
        >
          <option value="">Select city</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-1">
        <label className="text-sm font-medium text-ink dark:text-gray-200">Travel date</label>
        <input
          type="date"
          value={date}
          min={todayISO()}
          onChange={(e) => setDate(e.target.value)}
          className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600"
        />
      </div>

      <div className="sm:col-span-1">
        <Button type="submit" className="w-full">
          Search buses
        </Button>
      </div>

      {error && <p className="text-sm text-red-600 sm:col-span-4">{error}</p>}
    </form>
  );
}

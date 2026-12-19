import clsx from 'clsx';

interface SeatMapProps {
  seatLayout: string[];
  bookedSeats: string[];
  selectedSeats: string[];
  onToggleSeat: (seat: string) => void;
  maxSeats?: number;
}

function groupByRow(seats: string[]): Record<string, string[]> {
  const rows: Record<string, string[]> = {};
  for (const seat of seats) {
    const row = seat.charAt(0);
    if (!rows[row]) rows[row] = [];
    rows[row].push(seat);
  }
  return rows;
}

export function SeatMap({ seatLayout, bookedSeats, selectedSeats, onToggleSeat, maxSeats = 6 }: SeatMapProps) {
  const rows = groupByRow(seatLayout);
  const rowKeys = Object.keys(rows).sort();

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-4 text-xs text-muted dark:text-gray-400">
        <LegendItem swatchClass="bg-white border border-gray-300 dark:bg-primary-700" label="Available" />
        <LegendItem swatchClass="bg-primary-600" label="Selected" />
        <LegendItem swatchClass="bg-gray-300 dark:bg-gray-600" label="Booked" />
      </div>

      <div className="inline-flex flex-col gap-2 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:bg-primary-900 dark:border-primary-700">
        <div className="mb-1 flex justify-end pr-2">
          <span className="text-[10px] uppercase tracking-wide text-muted dark:text-gray-500">🚚 Driver</span>
        </div>
        {rowKeys.map((row) => (
          <div key={row} className="flex gap-2">
            {rows[row].map((seat) => {
              const isBooked = bookedSeats.includes(seat);
              const isSelected = selectedSeats.includes(seat);
              const disableNew = !isSelected && !isBooked && selectedSeats.length >= maxSeats;

              return (
                <button
                  key={seat}
                  type="button"
                  disabled={isBooked || disableNew}
                  onClick={() => onToggleSeat(seat)}
                  title={seat}
                  className={clsx(
                    'focus-ring flex h-9 w-9 items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors',
                    isBooked && 'cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-gray-600 dark:text-gray-400',
                    !isBooked && isSelected && 'bg-primary-600 text-white',
                    !isBooked && !isSelected && !disableNew && 'border border-gray-300 bg-white text-ink hover:border-primary-500 dark:bg-primary-700 dark:text-gray-100 dark:border-primary-500',
                    !isBooked && disableNew && !isSelected && 'cursor-not-allowed border border-gray-200 bg-gray-100 text-gray-400 dark:bg-primary-800'
                  )}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p className="mt-2 text-xs text-muted dark:text-gray-400">
        Select up to {maxSeats} seats. {selectedSeats.length} of {maxSeats} selected.
      </p>
    </div>
  );
}

function LegendItem({ swatchClass, label }: { swatchClass: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={clsx('h-3 w-3 rounded-sm', swatchClass)} />
      {label}
    </span>
  );
}

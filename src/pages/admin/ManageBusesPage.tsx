import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { busService } from '../../services/bus.service';
import { routeService } from '../../services/route.service';
import { Bus, RouteInfo, BusType } from '../../types';
import { Card, Badge, FullPageSpinner, EmptyState } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { getApiErrorMessage } from '../../lib/axios';

const busTypes: BusType[] = ['AC Seater', 'Non-AC Seater', 'AC Sleeper', 'Non-AC Sleeper', 'Semi Sleeper', 'Luxury'];

const busSchema = z.object({
  busNumber: z.string().min(2, 'Required'),
  busName: z.string().min(2, 'Required'),
  busType: z.enum(['AC Seater', 'Non-AC Seater', 'AC Sleeper', 'Non-AC Sleeper', 'Semi Sleeper', 'Luxury']),
  route: z.string().min(1, 'Select a route'),
  departureTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Use HH:mm'),
  arrivalTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Use HH:mm'),
  fare: z.coerce.number().positive('Must be positive'),
  totalSeats: z.coerce.number().int().min(1).max(80),
  amenities: z.string().optional(),
});
type BusForm = z.infer<typeof busSchema>;

function buildSeatLayout(totalSeats: number): string[] {
  const seats: string[] = [];
  for (let i = 0; i < totalSeats; i++) {
    const row = String.fromCharCode(65 + Math.floor(i / 4));
    const col = (i % 4) + 1;
    seats.push(`${row}${col}`);
  }
  return seats;
}

export function ManageBusesPage() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [routes, setRoutes] = useState<RouteInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Bus | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BusForm>({ resolver: zodResolver(busSchema) });

  const load = () => {
    setIsLoading(true);
    Promise.all([busService.list({ limit: 100 }), routeService.list({ limit: 100 })])
      .then(([busRes, routeRes]) => {
        setBuses(busRes.data);
        setRoutes(routeRes.data);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    reset({
      busNumber: '',
      busName: '',
      busType: 'AC Seater',
      route: routes[0]?._id ?? '',
      departureTime: '08:00',
      arrivalTime: '14:00',
      fare: undefined,
      totalSeats: 40,
      amenities: '',
    });
    setIsModalOpen(true);
  };

  const openEdit = (b: Bus) => {
    setEditing(b);
    reset({
      busNumber: b.busNumber,
      busName: b.busName,
      busType: b.busType,
      route: b.route._id,
      departureTime: b.departureTime,
      arrivalTime: b.arrivalTime,
      fare: b.fare,
      totalSeats: b.totalSeats,
      amenities: b.amenities.join(', '),
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: BusForm) => {
    const amenitiesList = data.amenities
      ? data.amenities.split(',').map((a) => a.trim()).filter(Boolean)
      : [];
    const payload = {
      busNumber: data.busNumber,
      busName: data.busName,
      busType: data.busType,
      route: data.route,
      departureTime: data.departureTime,
      arrivalTime: data.arrivalTime,
      fare: data.fare,
      totalSeats: data.totalSeats,
      seatLayout: buildSeatLayout(data.totalSeats),
      amenities: amenitiesList,
    };
    try {
      if (editing) {
        await busService.update(editing._id, payload);
        toast.success('Bus updated.');
      } else {
        await busService.create(payload);
        toast.success('Bus created.');
      }
      setIsModalOpen(false);
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const remove = async (b: Bus) => {
    if (!confirm(`Delete bus ${b.busName}?`)) return;
    try {
      await busService.remove(b._id);
      toast.success('Bus deleted.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Manage Buses</h1>
        <Button onClick={openCreate} disabled={routes.length === 0}>
          + Add Bus
        </Button>
      </div>
      {routes.length === 0 && !isLoading && (
        <p className="mt-2 text-sm text-amber-600">Create a route first before adding buses.</p>
      )}

      <Card className="mt-4 overflow-x-auto p-0">
        {isLoading ? (
          <FullPageSpinner />
        ) : buses.length === 0 ? (
          <EmptyState title="No buses yet" description="Add your first bus to start accepting bookings." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs text-muted dark:bg-primary-900 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Bus</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Fare</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((b) => (
                <tr key={b._id} className="border-t border-gray-100 dark:border-primary-700">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink dark:text-gray-100">{b.busName}</p>
                    <p className="font-mono text-xs text-muted dark:text-gray-400">{b.busNumber}</p>
                  </td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">
                    {b.route.source} → {b.route.destination}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone="info">{b.busType}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">₹{b.fare}</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">{b.totalSeats}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(b)}>
                        Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => remove(b)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editing ? 'Edit Bus' : 'Add Bus'}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Bus number" {...register('busNumber')} error={errors.busNumber?.message} />
            <Input label="Bus name" {...register('busName')} error={errors.busName?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-ink dark:text-gray-200">Bus type</label>
              <select {...register('busType')} className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600">
                {busTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-ink dark:text-gray-200">Route</label>
              <select {...register('route')} className="focus-ring rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:bg-primary-800 dark:text-gray-100 dark:border-primary-600">
                {routes.map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.source} → {r.destination}
                  </option>
                ))}
              </select>
              {errors.route && <span className="text-xs text-red-600">{errors.route.message}</span>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Departure (HH:mm)" {...register('departureTime')} error={errors.departureTime?.message} />
            <Input label="Arrival (HH:mm)" {...register('arrivalTime')} error={errors.arrivalTime?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Fare (₹)" type="number" {...register('fare')} error={errors.fare?.message} />
            <Input label="Total seats" type="number" {...register('totalSeats')} error={errors.totalSeats?.message} />
          </div>
          <Input label="Amenities (comma-separated)" placeholder="WiFi, Charging Point, Blanket" {...register('amenities')} />
          <Button type="submit" isLoading={isSubmitting}>
            {editing ? 'Save changes' : 'Create bus'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}

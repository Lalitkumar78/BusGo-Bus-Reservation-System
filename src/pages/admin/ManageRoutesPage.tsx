import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { routeService } from '../../services/route.service';
import { RouteInfo } from '../../types';
import { Card, FullPageSpinner, EmptyState } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { getApiErrorMessage } from '../../lib/axios';

const routeSchema = z.object({
  source: z.string().min(2, 'Required'),
  destination: z.string().min(2, 'Required'),
  distanceKm: z.coerce.number().positive('Must be positive'),
  durationMinutes: z.coerce.number().positive('Must be positive'),
});
type RouteForm = z.infer<typeof routeSchema>;

export function ManageRoutesPage() {
  const [routes, setRoutes] = useState<RouteInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<RouteInfo | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RouteForm>({ resolver: zodResolver(routeSchema) });

  const load = () => {
    setIsLoading(true);
    routeService
      .list({ limit: 100 })
      .then((res) => setRoutes(res.data))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditing(null);
    reset({ source: '', destination: '', distanceKm: undefined, durationMinutes: undefined });
    setIsModalOpen(true);
  };

  const openEdit = (r: RouteInfo) => {
    setEditing(r);
    reset({ source: r.source, destination: r.destination, distanceKm: r.distanceKm, durationMinutes: r.durationMinutes });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: RouteForm) => {
    try {
      if (editing) {
        await routeService.update(editing._id, data);
        toast.success('Route updated.');
      } else {
        await routeService.create({ ...data, stops: [] });
        toast.success('Route created.');
      }
      setIsModalOpen(false);
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const remove = async (r: RouteInfo) => {
    if (!confirm(`Delete route ${r.source} → ${r.destination}?`)) return;
    try {
      await routeService.remove(r._id);
      toast.success('Route deleted.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Manage Routes</h1>
        <Button onClick={openCreate}>+ Add Route</Button>
      </div>

      <Card className="mt-4 overflow-x-auto p-0">
        {isLoading ? (
          <FullPageSpinner />
        ) : routes.length === 0 ? (
          <EmptyState title="No routes yet" description="Add your first route to get started." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs text-muted dark:bg-primary-900 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Distance</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r._id} className="border-t border-gray-100 dark:border-primary-700">
                  <td className="px-4 py-3 text-ink dark:text-gray-100">{r.source}</td>
                  <td className="px-4 py-3 text-ink dark:text-gray-100">{r.destination}</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">{r.distanceKm} km</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">
                    {Math.floor(r.durationMinutes / 60)}h {r.durationMinutes % 60}m
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(r)}>
                        Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => remove(r)}>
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editing ? 'Edit Route' : 'Add Route'}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input label="Source city" {...register('source')} error={errors.source?.message} />
          <Input label="Destination city" {...register('destination')} error={errors.destination?.message} />
          <Input label="Distance (km)" type="number" {...register('distanceKm')} error={errors.distanceKm?.message} />
          <Input
            label="Duration (minutes)"
            type="number"
            {...register('durationMinutes')}
            error={errors.durationMinutes?.message}
          />
          <Button type="submit" isLoading={isSubmitting}>
            {editing ? 'Save changes' : 'Create route'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}

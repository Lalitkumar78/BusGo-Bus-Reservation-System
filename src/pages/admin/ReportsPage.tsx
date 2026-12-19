import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { adminService, RevenuePoint, PopularRoutePoint } from '../../services/admin.service';
import { Card, FullPageSpinner } from '../../components/ui/Card';

export function ReportsPage() {
  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [popularRoutes, setPopularRoutes] = useState<PopularRoutePoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminService.getRevenueChart(), adminService.getPopularRoutes()])
      .then(([r, p]) => {
        setRevenue(r);
        setPopularRoutes(p);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const totalRevenue = revenue.reduce((sum, r) => sum + r.revenue, 0);
  const totalBookingsInRange = revenue.reduce((sum, r) => sum + r.count, 0);

  if (isLoading) return <FullPageSpinner />;

  return (
    <div>
      <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Reports &amp; Analytics</h1>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <p className="text-xs text-muted dark:text-gray-400">Revenue (last 12 weeks)</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">₹{totalRevenue.toLocaleString()}</p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-muted dark:text-gray-400">Bookings (last 12 weeks)</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">{totalBookingsInRange}</p>
        </Card>
      </div>

      <Card className="mt-6 p-5">
        <h3 className="font-display font-semibold text-ink dark:text-gray-100">Revenue trend</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="_id" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="mt-6 p-5">
        <h3 className="font-display font-semibold text-ink dark:text-gray-100">Top performing routes</h3>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-muted dark:text-gray-400">
              <th className="pb-2">Route</th>
              <th className="pb-2">Bookings</th>
              <th className="pb-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {popularRoutes.map((r) => (
              <tr key={`${r._id.source}-${r._id.destination}`} className="border-t border-gray-100 dark:border-primary-700">
                <td className="py-2 text-ink dark:text-gray-100">
                  {r._id.source} → {r._id.destination}
                </td>
                <td className="py-2 text-muted dark:text-gray-400">{r.bookings}</td>
                <td className="py-2 text-muted dark:text-gray-400">₹{r.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

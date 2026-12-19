import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { adminService, DashboardStats, RevenuePoint, BookingStatusPoint, PopularRoutePoint } from '../../services/admin.service';
import { Card, FullPageSpinner } from '../../components/ui/Card';

const STATUS_COLORS: Record<string, string> = {
  pending: '#F5A623',
  confirmed: '#22C55E',
  cancelled: '#EF4444',
  completed: '#3B5BC7',
};

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [bookingsChart, setBookingsChart] = useState<BookingStatusPoint[]>([]);
  const [popularRoutes, setPopularRoutes] = useState<PopularRoutePoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminService.getStats(),
      adminService.getRevenueChart(),
      adminService.getBookingsChart(),
      adminService.getPopularRoutes(),
    ])
      .then(([s, r, b, p]) => {
        setStats(s);
        setRevenue(r);
        setBookingsChart(b);
        setPopularRoutes(p);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <FullPageSpinner />;
  if (!stats) return null;

  const statCards = [
    { label: 'Total users', value: stats.totalUsers },
    { label: 'Total buses', value: stats.totalBuses },
    { label: "Today's bookings", value: stats.todaysBookings },
    { label: 'Total bookings', value: stats.totalBookings },
    { label: 'Total revenue', value: `₹${stats.totalRevenue.toLocaleString()}` },
    { label: 'Revenue this month', value: `₹${stats.monthlyRevenue.toLocaleString()}` },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-xs text-muted dark:text-gray-400">{s.label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-ink dark:text-gray-100">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Revenue (last 12 weeks)</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="_id" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#1E3A8A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Bookings by status</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={bookingsChart} dataKey="count" nameKey="_id" outerRadius={90} label>
                  {bookingsChart.map((entry) => (
                    <Cell key={entry._id} fill={STATUS_COLORS[entry._id] ?? '#6B7280'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-5">
        <h3 className="font-display font-semibold text-ink dark:text-gray-100">Popular routes</h3>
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

import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';

const links = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/buses', label: 'Buses' },
  { to: '/admin/routes', label: 'Routes' },
  { to: '/admin/bookings', label: 'Bookings' },
  { to: '/admin/payments', label: 'Payments' },
  { to: '/admin/reports', label: 'Reports' },
  { to: '/admin/settings', label: 'Settings' },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-primary-900">
      <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-5 dark:bg-primary-800 dark:border-primary-700 md:block">
        <div className="mb-8 font-display text-xl font-bold text-primary-600 dark:text-white">BusGo Admin</div>
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-700 dark:text-white'
                    : 'text-muted hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-primary-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:bg-primary-800 dark:border-primary-700">
          <h1 className="font-display text-lg font-semibold text-ink dark:text-gray-100">Admin Panel</h1>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="focus-ring rounded-full p-2 text-muted hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-primary-700">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <span className="text-sm text-muted dark:text-gray-400">{user?.name}</span>
            <Button size="sm" variant="outline" onClick={handleLogout}>
              Log out
            </Button>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

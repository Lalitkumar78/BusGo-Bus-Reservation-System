import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/search', label: 'Search Buses' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur dark:bg-primary-900/90 dark:border-primary-700">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-primary-600 dark:text-white">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect x="3" y="6" width="26" height="16" rx="3" fill="currentColor" />
            <rect x="6" y="9" width="6" height="5" rx="1" className="fill-accent-500" />
            <rect x="14" y="9" width="6" height="5" rx="1" className="fill-accent-500" />
            <circle cx="9" cy="25" r="2.5" fill="currentColor" />
            <circle cx="23" cy="25" r="2.5" fill="currentColor" />
          </svg>
          BusGo
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-primary-600 dark:text-accent-400' : 'text-muted hover:text-primary-600 dark:text-gray-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="focus-ring rounded-full p-2 text-muted hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-primary-800"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/dashboard" className="text-sm font-medium text-ink hover:text-primary-600 dark:text-gray-200">
                Hi, {user.name.split(' ')[0]}
              </Link>
              <Button size="sm" variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login">
                <Button size="sm" variant="ghost">
                  Log in
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Sign up</Button>
              </Link>
            </div>
          )}

          <button
            className="focus-ring rounded-lg p-2 text-ink md:hidden dark:text-gray-100"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-200 px-4 py-3 md:hidden dark:border-primary-700">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm font-medium text-ink dark:text-gray-100" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-ink dark:text-gray-100" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
                <Button size="sm" variant="outline" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-ink dark:text-gray-100" onClick={() => setMenuOpen(false)}>
                  Log in
                </Link>
                <Link to="/register" className="text-sm font-medium text-ink dark:text-gray-100" onClick={() => setMenuOpen(false)}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

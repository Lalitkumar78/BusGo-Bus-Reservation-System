import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:bg-primary-900 dark:border-primary-700">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div>
          <h4 className="font-display text-lg font-bold text-primary-600 dark:text-white">BusGo</h4>
          <p className="mt-2 text-sm text-muted dark:text-gray-400">
            Book intercity bus tickets in minutes — real-time seats, instant e-tickets.
          </p>
        </div>
        <div>
          <h5 className="font-semibold text-ink dark:text-gray-100">Company</h5>
          <ul className="mt-2 space-y-1.5 text-sm text-muted dark:text-gray-400">
            <li><Link to="/about" className="hover:text-primary-600">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary-600">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold text-ink dark:text-gray-100">Legal</h5>
          <ul className="mt-2 space-y-1.5 text-sm text-muted dark:text-gray-400">
            <li><Link to="/terms" className="hover:text-primary-600">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold text-ink dark:text-gray-100">Account</h5>
          <ul className="mt-2 space-y-1.5 text-sm text-muted dark:text-gray-400">
            <li><Link to="/login" className="hover:text-primary-600">Log in</Link></li>
            <li><Link to="/admin/login" className="hover:text-primary-600">Admin login</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 py-4 text-center text-xs text-muted dark:border-primary-700 dark:text-gray-500">
        © {new Date().getFullYear()} BusGo. All rights reserved.
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="font-display text-6xl font-bold text-primary-600 dark:text-accent-400">404</div>
      <h1 className="mt-4 font-display text-xl font-semibold text-ink dark:text-gray-100">This route doesn't exist</h1>
      <p className="mt-2 text-sm text-muted dark:text-gray-400">
        The page you're looking for may have moved, or the URL might be mistyped.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}

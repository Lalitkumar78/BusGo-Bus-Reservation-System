import { BusSearchForm } from '../components/BusSearchForm';

const features = [
  { icon: '🎫', title: 'Instant e-tickets', desc: 'QR-coded tickets generated the moment you pay — no counter, no queue.' },
  { icon: '💺', title: 'Live seat maps', desc: 'See exactly which seats are free in real time before you commit.' },
  { icon: '🔒', title: 'Secure payments', desc: 'Card, UPI, or netbanking — encrypted end to end.' },
  { icon: '↩️', title: 'Easy cancellations', desc: 'Cancel from your dashboard and get refunds processed automatically.' },
];

export function LandingPage() {
  return (
    <div>
      <section className="bg-primary-600 dark:bg-primary-900">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-display text-3xl font-bold text-white sm:text-5xl">
              Your seat is booked before the bus even leaves.
            </h1>
            <p className="mt-4 text-primary-100">
              Compare departures, pick your seat, and get your ticket in under two minutes.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-4xl">
            <BusSearchForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-center font-display text-2xl font-bold text-ink dark:text-gray-100">Why travel with BusGo</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-gray-200 p-5 dark:border-primary-700">
              <div className="text-2xl">{f.icon}</div>
              <h3 className="mt-3 font-display font-semibold text-ink dark:text-gray-100">{f.title}</h3>
              <p className="mt-1 text-sm text-muted dark:text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50 py-14 dark:bg-primary-800 dark:border-primary-700">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-gray-100">Popular routes right now</h2>
          <p className="mt-2 text-sm text-muted dark:text-gray-400">
            Mumbai → Pune · Delhi → Jaipur · Bengaluru → Chennai · Hyderabad → Bengaluru
          </p>
        </div>
      </section>
    </div>
  );
}

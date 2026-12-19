export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-gray-100">About BusGo</h1>
      <p className="mt-4 text-muted dark:text-gray-400">
        BusGo is a full-stack bus reservation platform built to make intercity travel booking simple: search live
        departures, pick your exact seat, pay securely, and carry a QR ticket on your phone. This project was built
        as a portfolio-grade demonstration of a production-style reservation system, covering authentication,
        role-based access, real-time seat locking, and an admin operations panel.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div>
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Our mission</h3>
          <p className="mt-1 text-sm text-muted dark:text-gray-400">Remove the friction between deciding to travel and having a confirmed seat.</p>
        </div>
        <div>
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Coverage</h3>
          <p className="mt-1 text-sm text-muted dark:text-gray-400">Routes across major Indian metro corridors, with more added regularly.</p>
        </div>
        <div>
          <h3 className="font-display font-semibold text-ink dark:text-gray-100">Support</h3>
          <p className="mt-1 text-sm text-muted dark:text-gray-400">Reach our team any time via the contact page for booking help.</p>
        </div>
      </div>
    </div>
  );
}

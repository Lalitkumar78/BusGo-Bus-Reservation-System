export function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-gray-100">Terms &amp; Conditions</h1>
      <div className="mt-6 space-y-4 text-sm text-muted dark:text-gray-400">
        <p>By booking through BusGo, you agree to arrive at the boarding point at least 15 minutes before departure.</p>
        <p>Tickets are non-transferable. A valid photo ID matching the passenger name must be presented at boarding.</p>
        <p>Cancellations made more than 24 hours before departure are eligible for a full refund to the original payment method.</p>
        <p>BusGo is not liable for delays caused by traffic, weather, or events outside the operator's control.</p>
        <p>Seat selection is subject to availability at the time of payment confirmation.</p>
      </div>
    </div>
  );
}

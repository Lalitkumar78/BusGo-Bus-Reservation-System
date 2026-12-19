export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink dark:text-gray-100">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm text-muted dark:text-gray-400">
        <p>We collect only the information required to process bookings: your name, contact details, and payment status.</p>
        <p>Passwords are hashed with bcrypt and never stored or transmitted in plain text.</p>
        <p>We never sell your personal data to third parties. Payment details are processed by the gateway and are not stored on our servers.</p>
        <p>You may request account deletion at any time by contacting support.</p>
      </div>
    </div>
  );
}

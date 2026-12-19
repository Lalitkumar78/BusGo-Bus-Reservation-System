import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { paymentService } from '../../services/payment.service';
import { Payment } from '../../types';
import { Card, Badge, FullPageSpinner, EmptyState } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../lib/axios';

const statusTone = {
  success: 'success',
  failed: 'danger',
  refunded: 'warning',
} as const;

export function ManagePaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refundingId, setRefundingId] = useState<string | null>(null);

  const load = () => {
    setIsLoading(true);
    paymentService
      .listAll({ limit: 100 })
      .then((res) => setPayments(res.data))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, []);

  const handleRefund = async (bookingId: string) => {
    if (!confirm('Process refund for this cancelled booking?')) return;
    setRefundingId(bookingId);
    try {
      await paymentService.refund(bookingId);
      toast.success('Refund processed.');
      load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setRefundingId(null);
    }
  };

  return (
    <div>
      <h1 className="font-display text-xl font-semibold text-ink dark:text-gray-100">Manage Payments</h1>

      <Card className="mt-4 overflow-x-auto p-0">
        {isLoading ? (
          <FullPageSpinner />
        ) : payments.length === 0 ? (
          <EmptyState title="No payments found" />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs text-muted dark:bg-primary-900 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Booking</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-t border-gray-100 dark:border-primary-700">
                  <td className="px-4 py-3 font-mono text-xs text-muted dark:text-gray-400">{p.transactionId}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted dark:text-gray-400">{p.booking?.bookingId}</td>
                  <td className="px-4 py-3 uppercase text-ink dark:text-gray-100">{p.method}</td>
                  <td className="px-4 py-3 text-muted dark:text-gray-400">₹{p.amount}</td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {p.status === 'success' && p.booking?.status === 'cancelled' && p.booking?.paymentStatus === 'refunded' && (
                      <Button size="sm" variant="outline" isLoading={refundingId === p.booking._id} onClick={() => handleRefund(p.booking._id)}>
                        Mark refunded
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}

import Avatar from '@/components/ui/Avatar';
import { ActivityItem, TransactionWithType } from '@/hooks/useTransactions';
import { CURRENCY_SYMBOLS, STATUS_CONFIG } from '@/lib/constants';

function DetailRow({ label, value, mono = false, highlight = false }: {
  label: string; value: string; mono?: boolean; highlight?: boolean;
}) {
  return (
    <div className="flex justify-between items-start gap-4 text-sm">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className={[
        'text-right font-medium',
        mono ? 'font-mono text-xs text-gray-500' : '',
        highlight ? 'text-[#16A34A] font-semibold' : 'text-[#0D1421]',
      ].join(' ')}>{value}</span>
    </div>
  );
}

interface Props {
  item: ActivityItem;
  onClose: () => void;
}

export default function DetailDrawer({ item, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div className="bg-white rounded-3xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#0D1421]">
            {item.type === 'topup' ? 'Top-up details' : 'Transfer details'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        </div>

        {item.type === 'topup' ? (
          <div className="space-y-3">
            <DetailRow label="Type" value="Wallet top-up" />
            <DetailRow label="Amount" value={`${CURRENCY_SYMBOLS[item.currency]}${Number(item.amount).toFixed(2)} ${item.currency}`} />
            <DetailRow label="Reference" value={item.stripePaymentIntentId} mono />
            <DetailRow label="Date" value={new Date(item.createdAt).toLocaleString('en-GB')} />
            <div className="mt-4 rounded-xl px-4 py-2.5 text-sm font-medium text-center bg-[#ECFDF5] text-[#16A34A]">Completed</div>
          </div>
        ) : (() => {
          const tx = item as TransactionWithType;
          const { badgeColor, label } = STATUS_CONFIG[tx.status];
          return (
            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-[#F0F2F5]">
                <Avatar firstName={tx.recipient.firstName} lastName={tx.recipient.lastName} size="lg" />
                <div>
                  <p className="font-semibold text-[#0D1421]">{tx.recipient.firstName} {tx.recipient.lastName}</p>
                  <p className="text-sm text-gray-400">{tx.recipient.bankName}</p>
                </div>
              </div>
              <DetailRow label="You sent" value={`${CURRENCY_SYMBOLS[tx.sourceCurrency]}${Number(tx.sourceAmount).toFixed(2)} ${tx.sourceCurrency}`} />
              <DetailRow label="They received" value={`${Number(tx.destinationAmount).toLocaleString()} ${tx.destinationCurrency}`} highlight />
              <DetailRow label="Exchange rate" value={`1 GBP = ${Number(tx.exchangeRate).toLocaleString()} ${tx.destinationCurrency}`} />
              <DetailRow label="Fee" value={`£${Number(tx.fee).toFixed(2)}`} />
              <DetailRow label="Reference" value={tx.payoutReference} mono />
              <DetailRow label="Date" value={new Date(tx.createdAt).toLocaleString('en-GB')} />
              {tx.settledAt && <DetailRow label="Settled" value={new Date(tx.settledAt).toLocaleString('en-GB')} />}
              <div className={`mt-4 rounded-xl px-4 py-2.5 text-sm font-medium text-center ${badgeColor}`}>{label}</div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

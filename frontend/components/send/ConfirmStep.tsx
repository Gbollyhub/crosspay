import Button from '@/components/ui/Button';
import { Recipient, Quote, Wallet } from '@/lib/api';
import { CURRENCY_SYMBOLS } from '@/lib/constants';
import { formatRate } from '@/hooks/useSend';
import { Zap } from 'lucide-react';

interface Props {
  selectedRecipient: Recipient;
  sourceWallet: Wallet;
  amount: string;
  quote: Quote;
  sending: boolean;
  onBack: () => void;
  onSend: () => void;
}

function Row({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={highlight ? 'font-semibold text-[#16A34A] text-base' : 'font-medium text-[#0D1421]'}>
        {value}
      </span>
    </div>
  );
}

export default function ConfirmStep({ selectedRecipient, sourceWallet, amount, quote, sending, onBack, onSend }: Props) {
  const srcSymbol = CURRENCY_SYMBOLS[sourceWallet.currency] ?? '';

  return (
    <div className="space-y-5">
      <div>
        <button onClick={onBack} className="text-sm text-gray-400 hover:text-gray-600 mb-3">
          ← Back
        </button>
        <h1 className="text-2xl font-semibold text-[#0D1421]">Review your transfer</h1>
        <p className="text-gray-500 text-sm mt-1">Please confirm all details before sending</p>
      </div>

      <div className="bg-white border border-[#E8EBF0] rounded-2xl overflow-hidden">
        <div className="bg-[#F7F8FA] p-4 border-b border-[#E8EBF0]">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Recipient</p>
          <p className="font-semibold text-[#0D1421]">{selectedRecipient.firstName} {selectedRecipient.lastName}</p>
          <p className="text-sm text-gray-500">{selectedRecipient.bankName} · ····{selectedRecipient.accountNumber.slice(-4)}</p>
        </div>
        <div className="p-4 space-y-3">
          <Row label={`You send (${sourceWallet.currency})`} value={`${srcSymbol}${Number(amount).toFixed(2)}`} />
          <Row label="Fee" value={`${srcSymbol}${Number(quote.feeAmount).toFixed(2)}`} />
          <Row
            label="Exchange rate"
            value={formatRate(sourceWallet.currency, Number(quote.exchangeRate), selectedRecipient.currency)}
          />
          <div className="border-t border-[#F0F2F5] pt-3">
            <Row
              label="Recipient gets"
              value={`${CURRENCY_SYMBOLS[selectedRecipient.currency] ?? ''}${Number(quote.destinationAmount).toLocaleString()} ${selectedRecipient.currency}`}
              highlight
            />
          </div>
        </div>
      </div>

      {/* Settlement note */}
      <div className="flex items-start gap-2 bg-[#ECFDF5] rounded-2xl p-4 text-sm text-[#16A34A]">
        <Zap size={15} className="shrink-0 mt-0.5" />
        <span>
          {sourceWallet.currency === 'GBP'
            ? 'Collected via Stripe · Settled via Flutterwave in recipient\'s country.'
            : 'Collected via Flutterwave · Settled via Stripe/bank to recipient\'s UK account.'}
          {' '}Typically under 1 minute.
        </span>
      </div>

      <Button fullWidth size="lg" onClick={onSend} disabled={sending}>
        {sending ? 'Processing…' : 'Confirm & send'}
      </Button>
    </div>
  );
}

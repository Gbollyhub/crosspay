import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Recipient, Quote, Wallet } from '@/lib/api';
import { CURRENCY_FLAGS, CURRENCY_SYMBOLS } from '@/lib/constants';
import { formatRate } from '@/hooks/useSend';
import { AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';

interface Props {
  selectedRecipient: Recipient;
  sourceWallet: Wallet | null;
  amount: string;
  onAmountChange: (val: string) => void;
  quote: Quote | null;
  quoteLoading: boolean;
  onBack: () => void;
  onContinue: () => void;
}

export default function AmountStep({
  selectedRecipient, sourceWallet, amount, onAmountChange,
  quote, quoteLoading, onBack, onContinue,
}: Props) {
  const srcSymbol = CURRENCY_SYMBOLS[sourceWallet?.currency ?? 'GBP'] ?? '';
  const hasFunds = sourceWallet && Number(sourceWallet.balance) >= Number(amount || 0);

  return (
    <div className="space-y-5">
      <div>
        <button onClick={onBack} className="text-sm text-gray-400 hover:text-gray-600 mb-3">
          ← Back
        </button>
        <h1 className="text-2xl font-semibold text-[#0D1421]">How much are you sending?</h1>
        <p className="text-gray-500 text-sm mt-1">
          To {selectedRecipient.firstName} {selectedRecipient.lastName} · {CURRENCY_FLAGS[selectedRecipient.currency]} {selectedRecipient.currency}
        </p>
      </div>

      {/* Corridor badge */}
      {sourceWallet && (
        <div className="flex items-center gap-2 bg-[#EEF4FF] border border-[#C7DCFF] rounded-xl px-4 py-2.5 text-sm">
          <span className="font-semibold text-[#0067F5]">
            {CURRENCY_FLAGS[sourceWallet.currency]} {sourceWallet.currency}
          </span>
          <RefreshCw size={13} className="text-[#0067F5]" />
          <span className="font-semibold text-[#0067F5]">
            {CURRENCY_FLAGS[selectedRecipient.currency]} {selectedRecipient.currency}
          </span>
          <span className="ml-auto text-[#8A94A6] text-xs">
            Balance: {srcSymbol}{Number(sourceWallet.balance).toFixed(2)}
          </span>
        </div>
      )}

      {/* No wallet warning */}
      {!sourceWallet && (
        <div className="flex items-start gap-2 bg-[#FEF2F2] border border-red-100 rounded-xl px-4 py-3 text-sm text-[#DC2626]">
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          <span>
            You need a funded {selectedRecipient.currency === 'GBP' ? 'NGN, GHS, or KES' : 'GBP'} wallet to send this transfer.{' '}
            <Link href="/top-up" className="underline font-medium">Top up here</Link>.
          </span>
        </div>
      )}

      <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5">
        <label className="text-xs text-gray-400 font-medium uppercase tracking-wider">
          You send ({sourceWallet?.currency ?? '—'})
        </label>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-3xl font-semibold text-[#0067F5]">{srcSymbol}</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            className="flex-1 text-4xl font-semibold text-[#0D1421] bg-transparent focus:outline-none"
            placeholder="0.00"
            min="1"
            disabled={!sourceWallet}
          />
        </div>
      </div>

      {/* Balance warning */}
      {sourceWallet && amount && Number(amount) > 0 && !hasFunds && (
        <div className="flex items-start gap-2 bg-[#FEF2F2] border border-red-100 rounded-xl px-4 py-3 text-sm text-[#DC2626]">
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          <span>
            Insufficient balance. You have {srcSymbol}{Number(sourceWallet.balance).toFixed(2)} —{' '}
            <Link href="/top-up" className="underline font-medium">top up here</Link>.
          </span>
        </div>
      )}

      {/* Quote */}
      {quote && !quoteLoading && (
        <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Exchange rate</span>
            <span className="font-medium text-[#0D1421]">
              {formatRate(sourceWallet!.currency, Number(quote.exchangeRate), selectedRecipient.currency)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">CrossPay fee</span>
            <span className="font-medium text-[#0D1421]">
              {srcSymbol}{Number(quote.feeAmount).toFixed(2)}
            </span>
          </div>
          <div className="border-t border-[#F0F2F5] pt-3 flex justify-between">
            <span className="font-semibold text-[#0D1421]">Recipient gets</span>
            <span className="font-semibold text-[#16A34A] text-lg">
              {CURRENCY_SYMBOLS[selectedRecipient.currency] ?? ''}{Number(quote.destinationAmount).toLocaleString()} {selectedRecipient.currency}
            </span>
          </div>
        </div>
      )}

      {quoteLoading && (
        <div className="text-center text-sm text-gray-400">Getting best rate…</div>
      )}

      <Button
        fullWidth size="lg"
        disabled={!quote || !amount || !hasFunds}
        onClick={onContinue}
      >
        Continue <ArrowRight size={16} />
      </Button>
    </div>
  );
}

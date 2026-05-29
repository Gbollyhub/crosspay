import Avatar from '@/components/ui/Avatar';
import { Recipient } from '@/lib/api';
import { CURRENCY_FLAGS } from '@/lib/constants';
import { ChevronRight } from 'lucide-react';

interface Props {
  recipients: Recipient[];
  onSelect: (r: Recipient) => void;
}

export default function RecipientList({ recipients, onSelect }: Props) {
  if (recipients.length === 0) {
    return (
      <p className="text-center text-sm text-gray-400 py-4">No recipients yet. Add one above.</p>
    );
  }

  return (
    <>
      {recipients.map((r) => (
        <button
          key={r.id}
          onClick={() => onSelect(r)}
          className="w-full flex items-center justify-between bg-white border border-[#E8EBF0] rounded-2xl p-4 hover:border-[#0067F5] hover:shadow-sm transition-all"
        >
          <div className="flex items-center gap-3">
            <Avatar firstName={r.firstName} lastName={r.lastName} />
            <div className="text-left">
              <p className="font-medium text-[#0D1421] text-sm">{r.firstName} {r.lastName}</p>
              <p className="text-xs text-gray-400">
                {r.bankName} · {CURRENCY_FLAGS[r.currency] ?? '🌍'} {r.currency}
              </p>
            </div>
          </div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      ))}
    </>
  );
}

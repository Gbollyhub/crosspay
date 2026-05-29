import Avatar from '@/components/ui/Avatar';
import { ActivityItem, TransactionWithType } from '@/hooks/useTransactions';
import { CURRENCY_SYMBOLS, STATUS_CONFIG } from '@/lib/constants';
import { ArrowDownLeft, ChevronRight } from 'lucide-react';

function TopUpRow({ item, onClick }: { item: ActivityItem & { type: 'topup' }; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#F7F8FA] transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
          <ArrowDownLeft size={16} className="text-[#16A34A]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[#0D1421]">Wallet top-up</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(item.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-[#16A34A]">
            +{CURRENCY_SYMBOLS[item.currency]}{Number(item.amount).toFixed(2)}
          </p>
          <span className="text-xs text-[#16A34A]">Completed</span>
        </div>
        <ChevronRight size={14} className="text-gray-300" />
      </div>
    </button>
  );
}

function TransferRow({ item, onClick }: { item: TransactionWithType; onClick: () => void }) {
  const { label } = STATUS_CONFIG[item.status];
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#F7F8FA] transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <Avatar firstName={item.recipient.firstName} lastName={item.recipient.lastName} />
        <div>
          <p className="text-sm font-medium text-[#0D1421]">
            {item.recipient.firstName} {item.recipient.lastName}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {label} · {new Date(item.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-[#0D1421]">
            -{CURRENCY_SYMBOLS[item.sourceCurrency]}{Number(item.sourceAmount).toFixed(2)}
          </p>
          <p className="text-xs text-gray-400">
            {Number(item.destinationAmount).toLocaleString()} {item.destinationCurrency}
          </p>
        </div>
        <ChevronRight size={14} className="text-gray-300" />
      </div>
    </button>
  );
}

interface Props {
  groups: [string, ActivityItem[]][];
  onSelectItem: (item: ActivityItem) => void;
}

export default function ActivityList({ groups, onSelectItem }: Props) {
  return (
    <div className="space-y-6">
      {groups.map(([dateLabel, items]) => (
        <div key={dateLabel}>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
            {dateLabel}
          </p>
          <div className="bg-white border border-[#E8EBF0] rounded-2xl overflow-hidden divide-y divide-[#F0F2F5]">
            {items.map((item) =>
              item.type === 'topup' ? (
                <TopUpRow key={item.id} item={item} onClick={() => onSelectItem(item)} />
              ) : (
                <TransferRow key={item.id} item={item as TransactionWithType} onClick={() => onSelectItem(item)} />
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

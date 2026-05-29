import Link from 'next/link';
import Avatar from '@/components/ui/Avatar';
import { ActivityItem, TransferItem } from '@/hooks/useDashboard';
import { STATUS_CONFIG } from '@/lib/constants';
import { ArrowDownLeft, ChevronRight } from 'lucide-react';

interface Props {
  activity: ActivityItem[];
  loading: boolean;
  balanceHidden: boolean;
}

export default function ActivityFeed({ activity, loading, balanceHidden }: Props) {
  return (
    <div className="bg-white border border-[#E8EBF0] rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0F2F5]">
        <h2 className="text-sm font-semibold text-[#0D1B3E]">Recent activity</h2>
        <Link href="/transactions" className="text-xs text-[#0067F5] font-semibold hover:underline">View all</Link>
      </div>

      {loading ? (
        <div className="p-10 text-center text-[#8A94A6] text-sm">Loading…</div>
      ) : activity.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-[#8A94A6] text-sm mb-3">No activity yet.</p>
          <Link href="/send">
            <button className="bg-[#0067F5] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#0055D4] transition-colors">
              Send your first payment
            </button>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-[#F0F2F5]">
          {activity.map((item) => (
            <Link key={item.id} href="/transactions"
              className="flex items-center justify-between px-5 py-4 hover:bg-[#F7F9FF] transition-colors"
            >
              {item.type === 'topup' ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ECFDF5] flex items-center justify-center shrink-0">
                      <ArrowDownLeft size={16} className="text-[#16A34A]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0D1B3E]">Wallet top-up</p>
                      <p className="text-xs text-[#8A94A6] mt-0.5">
                        {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#16A34A]">
                      {balanceHidden ? '••••' : `+£${Number(item.amount).toFixed(2)}`}
                    </p>
                    <ChevronRight size={14} className="text-[#8A94A6]" />
                  </div>
                </>
              ) : (() => {
                const tx = item as TransferItem;
                const { color, icon: Icon } = STATUS_CONFIG[tx.status];
                return (
                  <>
                    <div className="flex items-center gap-3">
                      <Avatar firstName={tx.recipient.firstName} lastName={tx.recipient.lastName} />
                      <div>
                        <p className="text-sm font-medium text-[#0D1B3E]">
                          {tx.recipient.firstName} {tx.recipient.lastName}
                        </p>
                        <p className={`text-xs mt-0.5 flex items-center gap-1 ${color}`}>
                          <Icon size={10} />
                          {STATUS_CONFIG[tx.status].label} · {new Date(tx.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-[#0D1B3E]">
                          {balanceHidden ? '••••' : `-£${Number(tx.sourceAmount).toFixed(2)}`}
                        </p>
                        <p className="text-xs text-[#8A94A6]">
                          {Number(tx.destinationAmount).toLocaleString()} {tx.destinationCurrency}
                        </p>
                      </div>
                      <ChevronRight size={14} className="text-[#8A94A6]" />
                    </div>
                  </>
                );
              })()}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

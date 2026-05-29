interface Props {
  loading: boolean;
  balanceHidden: boolean;
  monthlySent: number;
  transferCount: number;
  lastTopUp: { amount: string; createdAt: string } | undefined;
}

export default function StatCards({ loading, balanceHidden, monthlySent, transferCount, lastTopUp }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5">
        <p className="text-xs text-[#8A94A6] font-medium mb-1">Sent this month</p>
        <p className="text-2xl font-semibold text-[#0D1B3E]">
          {loading ? '—' : balanceHidden ? '••••' : `£${monthlySent.toFixed(2)}`}
        </p>
        <p className="text-xs text-[#8A94A6] mt-1">GBP transferred</p>
      </div>
      <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5">
        <p className="text-xs text-[#8A94A6] font-medium mb-1">Transfers</p>
        <p className="text-2xl font-semibold text-[#0D1B3E]">
          {loading ? '—' : transferCount}
        </p>
        <p className="text-xs text-[#8A94A6] mt-1">Total sent</p>
      </div>
      <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5">
        <p className="text-xs text-[#8A94A6] font-medium mb-1">Last top-up</p>
        <p className="text-2xl font-semibold text-[#0D1B3E]">
          {loading ? '—' : lastTopUp ? (balanceHidden ? '••••' : `£${Number(lastTopUp.amount).toFixed(2)}`) : '—'}
        </p>
        <p className="text-xs text-[#8A94A6] mt-1">
          {lastTopUp
            ? new Date(lastTopUp.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
            : 'No top-ups yet'}
        </p>
      </div>
    </div>
  );
}

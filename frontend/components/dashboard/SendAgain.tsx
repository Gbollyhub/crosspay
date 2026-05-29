import Link from 'next/link';
import Avatar from '@/components/ui/Avatar';
import { Recipient } from '@/lib/api';

interface Props {
  recipients: Recipient[];
}

export default function SendAgain({ recipients }: Props) {
  return (
    <div className="bg-white border border-[#E8EBF0] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-[#0D1B3E]">Send again</h2>
        <Link href="/send" className="text-xs text-[#0067F5] font-semibold hover:underline">See all</Link>
      </div>
      <div className="flex gap-5 overflow-x-auto pb-1">
        {recipients.map((r) => (
          <Link key={r.id} href={`/send?recipientId=${r.id}`}
            className="flex flex-col items-center gap-2 min-w-[64px] group"
          >
            <Avatar firstName={r.firstName} lastName={r.lastName} size="lg" />
            <p className="text-xs text-[#0D1B3E] font-medium text-center group-hover:text-[#0067F5] transition-colors leading-tight">
              {r.firstName}
            </p>
            <p className="text-xs text-[#8A94A6] text-center">{r.bankName.split(' ')[0]}</p>
          </Link>
        ))}
        <Link href="/send" className="flex flex-col items-center gap-2 min-w-[64px] group">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#E8EBF0] flex items-center justify-center text-[#8A94A6] group-hover:border-[#0067F5] group-hover:text-[#0067F5] transition-all">
            <span className="text-xl leading-none">+</span>
          </div>
          <p className="text-xs text-[#8A94A6] group-hover:text-[#0067F5] transition-colors">New</p>
        </Link>
      </div>
    </div>
  );
}

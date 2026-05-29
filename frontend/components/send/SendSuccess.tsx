import Button from '@/components/ui/Button';
import { CheckCircle } from 'lucide-react';

interface Props {
  recipientName: string;
  txRef: string;
  onSendAnother: () => void;
  onViewTransactions: () => void;
}

export default function SendSuccess({ recipientName, txRef, onSendAnother, onViewTransactions }: Props) {
  return (
    <div className="text-center py-12 space-y-5">
      <div className="w-20 h-20 bg-[#ECFDF5] rounded-full flex items-center justify-center mx-auto">
        <CheckCircle size={40} className="text-[#16A34A]" />
      </div>
      <div>
        <h1 className="text-2xl font-semibold text-[#0D1421]">Transfer sent!</h1>
        <p className="text-gray-500 text-sm mt-2">
          {recipientName} will receive their funds shortly.
        </p>
        {txRef && <p className="text-xs text-gray-400 mt-2 font-mono">Ref: {txRef}</p>}
      </div>
      <div className="flex flex-col gap-3 pt-4">
        <Button fullWidth onClick={onSendAnother}>
          Send another
        </Button>
        <Button fullWidth variant="secondary" onClick={onViewTransactions}>
          View transactions
        </Button>
      </div>
    </div>
  );
}

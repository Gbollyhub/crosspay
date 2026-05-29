import { Filter, FILTER_OPTIONS } from '@/hooks/useTransactions';

interface Props {
  filter: Filter;
  onChange: (f: Filter) => void;
}

export default function FilterPills({ filter, onChange }: Props) {
  return (
    <div className="flex gap-2">
      {FILTER_OPTIONS.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={[
            'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
            filter === f
              ? 'bg-[#0067F5] text-white'
              : 'bg-white border border-[#E8EBF0] text-gray-600 hover:bg-gray-50',
          ].join(' ')}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

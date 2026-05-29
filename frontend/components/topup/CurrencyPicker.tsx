import { SupportedCurrency, CURRENCY_CONFIG } from '@/hooks/useTopUp';

interface Props {
  selected: SupportedCurrency;
  onChange: (c: SupportedCurrency) => void;
}

export default function CurrencyPicker({ selected, onChange }: Props) {
  return (
    <div>
      <p className="text-sm font-medium text-[#0D1421] mb-3">Select currency to add</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(Object.keys(CURRENCY_CONFIG) as SupportedCurrency[]).map((cur) => {
          const c = CURRENCY_CONFIG[cur];
          return (
            <button key={cur} onClick={() => onChange(cur)}
              className={['rounded-xl p-3 border text-left transition-all',
                selected === cur
                  ? 'bg-[#EEF4FF] border-[#0067F5]'
                  : 'bg-white border-[#E8EBF0] hover:border-[#0067F5]',
              ].join(' ')}
            >
              <span className="text-xl block mb-1">{c.flag}</span>
              <p className="text-xs font-semibold text-[#0D1B3E]">{cur}</p>
              <p className="text-xs text-[#8A94A6] truncate">{c.symbol}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

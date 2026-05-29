'use client';

import { useState } from 'react';

interface Props {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  rightElement?: React.ReactNode;
}

export default function FloatingInput({
  label, type = 'text', value, onChange, autoComplete, rightElement,
}: Props) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;
  return (
    <div className={`relative rounded-lg bg-[#EEF1F8] border-2 transition-colors ${focused ? 'border-[#0067F5]' : 'border-transparent'}`}>
      <label className={`absolute left-3 text-[#8A94A6] pointer-events-none transition-all duration-150 ${lifted ? 'top-1.5 text-xs' : 'top-3.5 text-sm'}`}>
        {label}
      </label>
      <input
        type={type} value={value} onChange={onChange} autoComplete={autoComplete}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        className="w-full bg-transparent pt-6 pb-2 px-3 text-sm text-[#1B2559] focus:outline-none pr-10"
      />
      {rightElement && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>}
    </div>
  );
}

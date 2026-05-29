'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { CURRENCY_FLAGS } from '@/lib/constants';

const COUNTRY_CURRENCY: Record<string, string> = {
  NG: 'NGN', GH: 'GHS', KE: 'KES', GB: 'GBP',
};

interface SaveData {
  firstName: string;
  lastName: string;
  bankName: string;
  accountNumber: string;
  country: string;
  currency: string;
}

interface Props {
  onClose: () => void;
  onSave: (data: SaveData) => Promise<void>;
}

export default function AddRecipientModal({ onClose, onSave }: Props) {
  const [form, setForm] = useState<SaveData>({
    firstName: '', lastName: '', bankName: '', accountNumber: '', country: 'NG', currency: 'NGN',
  });

  async function handleSave() {
    try {
      await onSave(form);
    } catch {
      alert('Failed to add recipient');
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md space-y-4">
        <h2 className="text-lg font-semibold text-[#0D1421]">New recipient</h2>
        {[
          { label: 'First name',      field: 'firstName',     placeholder: 'Ada' },
          { label: 'Last name',       field: 'lastName',      placeholder: 'Okafor' },
          { label: 'Bank name',       field: 'bankName',      placeholder: 'GTBank' },
          { label: 'Account number',  field: 'accountNumber', placeholder: '0123456789' },
        ].map(({ label, field, placeholder }) => (
          <div key={field}>
            <label className="text-sm font-medium text-[#0D1421] block mb-1">{label}</label>
            <input
              type="text"
              placeholder={placeholder}
              value={form[field as keyof SaveData]}
              onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))}
              className="w-full border border-[#E8EBF0] bg-[#F7F8FA] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0067F5]"
            />
          </div>
        ))}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-[#0D1421] block mb-1">Country</label>
            <select
              value={form.country}
              onChange={(e) => {
                const country = e.target.value;
                const currency = COUNTRY_CURRENCY[country] ?? 'NGN';
                setForm((p) => ({ ...p, country, currency }));
              }}
              className="w-full border border-[#E8EBF0] bg-[#F7F8FA] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#0067F5]"
            >
              <option value="NG">🇳🇬 Nigeria</option>
              <option value="GH">🇬🇭 Ghana</option>
              <option value="KE">🇰🇪 Kenya</option>
              <option value="GB">🇬🇧 United Kingdom</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-[#0D1421] block mb-1">Currency</label>
            <div className="w-full border border-[#E8EBF0] bg-[#F7F8FA] rounded-xl px-3 py-2.5 text-sm text-[#0D1421]">
              {CURRENCY_FLAGS[form.currency]} {form.currency}
            </div>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" fullWidth onClick={onClose}>Cancel</Button>
          <Button fullWidth onClick={handleSave}>Save recipient</Button>
        </div>
      </div>
    </div>
  );
}

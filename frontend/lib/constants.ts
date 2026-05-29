import { Clock, CheckCircle, XCircle, ArrowDownRight } from 'lucide-react';

export const CURRENCY_FLAGS: Record<string, string> = {
  GBP: '🇬🇧', NGN: '🇳🇬', GHS: '🇬🇭', KES: '🇰🇪', USD: '🇺🇸',
};

export const CURRENCY_SYMBOLS: Record<string, string> = {
  GBP: '£', NGN: '₦', GHS: '₵', KES: 'KSh', USD: '$',
};

export const STATUS_CONFIG = {
  PENDING:    { color: 'text-[#D97706]', bg: 'bg-[#FFFBEB]', badgeColor: 'bg-[#FFFBEB] text-[#D97706]', icon: Clock,         label: 'Pending' },
  PROCESSING: { color: 'text-[#0067F5]', bg: 'bg-[#EEF4FF]', badgeColor: 'bg-[#EEF1F8] text-[#0067F5]', icon: Clock,         label: 'Processing' },
  SETTLED:    { color: 'text-[#16A34A]', bg: 'bg-[#ECFDF5]', badgeColor: 'bg-[#ECFDF5] text-[#16A34A]', icon: CheckCircle,   label: 'Settled' },
  FAILED:     { color: 'text-[#DC2626]', bg: 'bg-[#FEF2F2]', badgeColor: 'bg-[#FEF2F2] text-[#DC2626]', icon: XCircle,       label: 'Failed' },
  REVERSED:   { color: 'text-gray-400',  bg: 'bg-gray-100',  badgeColor: 'bg-gray-100 text-gray-600',   icon: ArrowDownRight, label: 'Reversed' },
};

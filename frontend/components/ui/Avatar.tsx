const COLORS = [
  ['#E8F0FF', '#00A876'],
  ['#FEF3C7', '#D97706'],
  ['#FCE7F3', '#DB2777'],
  ['#D1FAE5', '#059669'],
  ['#EDE9FE', '#7C3AED'],
  ['#FEE2E2', '#DC2626'],
  ['#CFFAFE', '#0891B2'],
  ['#F3F4F6', '#374151'],
];

function colorForName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

interface AvatarProps {
  firstName: string;
  lastName: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' };

export default function Avatar({ firstName, lastName, size = 'md' }: AvatarProps) {
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
  const [bg, text] = colorForName(`${firstName}${lastName}`);

  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-bold shrink-0`}
      style={{ backgroundColor: bg, color: text }}
    >
      {initials}
    </div>
  );
}

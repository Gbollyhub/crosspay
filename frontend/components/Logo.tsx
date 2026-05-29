interface LogoProps {
  size?: number;
  showText?: boolean;
  dark?: boolean;
}

export default function Logo({ size = 32, showText = true, dark = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#0067F5" />

        {/* C arc — radius 6.5, opens right */}
        <path
          d="M22 15 A6.5 6.5 0 1 0 22 25"
          stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"
        />

        {/* Arrow → inside the C opening */}
        <line x1="20" y1="20" x2="27" y2="20" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
        <polyline
          points="24,17.5 27,20 24,22.5"
          stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"
        />
      </svg>

      {showText && (
        <span
          className={`text-xl font-semibold tracking-tight select-none lowercase ${dark ? 'text-white' : 'text-[#0067F5]'}`}
        >
          crosspay
        </span>
      )}
    </div>
  );
}

import { CSSProperties } from 'react';

interface MascotProps {
  mood?: 'happy' | 'excited' | 'thinking' | 'cheer';
  size?: number;
  speaking?: boolean;
  className?: string;
}

// A friendly cartoon lion-knight mascot drawn with SVG.
export function Mascot({ mood = 'happy', size = 120, speaking, className }: MascotProps) {
  const mouth: Record<string, string> = {
    happy: 'M38 58 Q50 70 62 58',
    excited: 'M38 56 Q50 74 62 56',
    thinking: 'M40 60 Q50 56 60 60',
    cheer: 'M36 56 Q50 78 64 56',
  };
  const eyeY = mood === 'excited' ? 38 : 40;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ animation: speaking ? 'bounce2 1s ease-in-out infinite' : 'floaty 4s ease-in-out infinite' } as CSSProperties}
    >
      {/* mane */}
      <g>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const cx = 50 + Math.cos(a) * 34;
          const cy = 48 + Math.sin(a) * 34;
          return <circle key={i} cx={cx} cy={cy} r="11" fill="#f59e0b" />;
        })}
      </g>
      {/* face */}
      <circle cx="50" cy="48" r="30" fill="#fde68a" />
      {/* ears */}
      <circle cx="26" cy="30" r="7" fill="#fbbf24" />
      <circle cx="74" cy="30" r="7" fill="#fbbf24" />
      {/* knight helmet strap */}
      <rect x="20" y="20" width="60" height="6" rx="3" fill="#7c3aed" opacity="0.85" />
      <circle cx="50" cy="23" r="4" fill="#fbbf24" />
      {/* eyes */}
      <circle cx="40" cy={eyeY} r="5" fill="#1f2937" />
      <circle cx="60" cy={eyeY} r="5" fill="#1f2937" />
      <circle cx="41.5" cy={eyeY - 1.5} r="1.6" fill="#fff" />
      <circle cx="61.5" cy={eyeY - 1.5} r="1.6" fill="#fff" />
      {/* cheeks */}
      <circle cx="32" cy="54" r="5" fill="#fb7185" opacity="0.55" />
      <circle cx="68" cy="54" r="5" fill="#fb7185" opacity="0.55" />
      {/* mouth */}
      <path d={mouth[mood]} stroke="#1f2937" strokeWidth="3" fill="none" strokeLinecap="round" />
      {speaking && <ellipse cx="50" cy="64" rx="6" ry="5" fill="#7c3aed" opacity="0.8" />}
      {/* whiskers */}
      <path d="M22 54 L32 53" stroke="#92400e" strokeWidth="1.5" />
      <path d="M22 58 L32 57" stroke="#92400e" strokeWidth="1.5" />
      <path d="M78 54 L68 53" stroke="#92400e" strokeWidth="1.5" />
      <path d="M78 58 L68 57" stroke="#92400e" strokeWidth="1.5" />
    </svg>
  );
}

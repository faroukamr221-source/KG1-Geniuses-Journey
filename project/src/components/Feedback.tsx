import { Star } from 'lucide-react';

export function Stars({ count, size = 28, animate }: { count: number; size?: number; animate?: boolean }) {
  return (
    <div className="flex gap-1 justify-center">
      {[0, 1, 2].map((i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={2}
          className={i < count ? 'text-accent-400 fill-accent-400' : 'text-gray-300 fill-gray-100'}
          style={animate && i < count ? { animation: `pop 0.5s ease-out ${i * 0.2}s both, sparkle 1.8s ease-in-out ${1 + i * 0.2}s infinite` } : undefined}
        />
      ))}
    </div>
  );
}

export function Confetti({ pieces = 40 }: { pieces?: number }) {
  const colors = ['#fbbf24', '#34d399', '#0ea5e9', '#f472b6', '#a78bfa', '#fb7185'];
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: pieces }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.6;
        const dur = 1.6 + Math.random() * 1.4;
        const color = colors[i % colors.length];
        const size = 8 + Math.random() * 10;
        const rot = Math.random() * 360;
        return (
          <div
            key={i}
            className="absolute top-0"
            style={{
              left: `${left}%`,
              width: size,
              height: size * 0.6,
              background: color,
              borderRadius: 2,
              transform: `rotate(${rot}deg)`,
              animation: `confetti ${dur}s linear ${delay}s forwards`,
            }}
          />
        );
      })}
    </div>
  );
}

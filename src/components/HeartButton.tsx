import { useRef } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';

interface HeartButtonProps {
  active: boolean;
  onToggle: () => void;
  ariaLabel: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function HeartButton({
  active,
  onToggle,
  ariaLabel,
  size = 'md',
  className = '',
}: HeartButtonProps) {
  const iconRef = useRef<SVGSVGElement | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggle();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && iconRef.current) {
      gsap.killTweensOf(iconRef.current);
      gsap.fromTo(
        iconRef.current,
        { scale: 1 },
        {
          scale: 1.32,
          duration: 0.18,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
          onComplete: () => {
            if (iconRef.current) {
              gsap.to(iconRef.current, {
                scale: 1,
                duration: 0.22,
                ease: 'back.out(2)',
              });
            }
          },
        }
      );
    }
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const btnSizes = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`inline-flex items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${btnSizes[size]} ${className}`}
    >
      <Heart
        ref={iconRef}
        className={`${iconSizes[size]} transition-colors duration-200 ${
          active
            ? 'fill-rose-600 text-rose-600'
            : 'fill-transparent text-zinc-500 dark:text-zinc-400'
        }`}
        strokeWidth={2}
      />
    </button>
  );
}

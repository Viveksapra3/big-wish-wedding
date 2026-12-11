interface WeddingImagePlaceholderProps {
  label: string;
  className?: string;
  placement?: 'center' | 'top-right' | 'top-center';
  compact?: boolean;
}

export default function WeddingImagePlaceholder({
  label,
  className = '',
  placement = 'center',
  compact = false,
}: WeddingImagePlaceholderProps) {
  const placementClass = {
    center: 'items-center justify-center',
    'top-right': 'items-start justify-end p-4 pt-20 sm:p-8 sm:pt-24',
    'top-center': 'items-start justify-center p-4',
  }[placement];

  return (
    <div
      role="img"
      aria-label={`${label}. Verified Indian wedding photography pending.`}
      className={`flex h-full w-full bg-[#30201B] text-center ${placementClass} ${className}`}
    >
      <div
        className={`border border-[#C6A15B]/60 bg-[#451327]/90 ${
          compact ? 'max-w-[15rem] px-3 py-3' : 'max-w-sm px-5 py-6'
        }`}
      >
        <span
          className={`block uppercase tracking-[0.24em] text-[#C6A15B] ${
            compact ? 'mb-1 text-[9px]' : 'mb-2 text-[10px]'
          }`}
        >
          Verified imagery pending
        </span>
        <span className={`block font-royal text-[#F8F1E5] ${compact ? 'text-base' : 'text-xl'}`}>
          {label}
        </span>
        <span
          className={`block leading-relaxed text-[#E8D5B5] ${
            compact ? 'mt-1 text-[10px]' : 'mt-2 text-xs'
          }`}
        >
          Replace with an authentic Indian wedding photograph or film.
        </span>
      </div>
    </div>
  );
}

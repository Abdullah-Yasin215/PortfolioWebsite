import { useState } from 'react';

interface AvatarProps {
  src?: string;
  alt: string;
  initials: string;
  variant: 'sidebar' | 'about';
}

export function Avatar({ src, alt, initials, variant }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  if (variant === 'sidebar') {
    return (
      <div className="bubble-tile relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#24272B] ring-1 ring-white/20">
        {showImage ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2B2F35] to-[#1A1C20] font-display text-sm font-bold tracking-wider text-white">
            {initials}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bubble-tile relative aspect-[4/4.2] w-full overflow-hidden rounded-[24px] bg-[#1C1F24] ring-1 ring-black/8 shadow-[0_14px_32px_-20px_rgba(15,17,20,0.4)] dark:ring-white/10">
      {showImage ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#EEF0F3] via-[#E3E7EC] to-[#D6DCE3] p-6 dark:from-[#22252B] dark:via-[#1B1E23] dark:to-[#14161A]">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#68707A] dark:text-[#9CA3AF]">
            Profile
          </span>
          <div className="flex flex-col items-start gap-2">
            <span className="font-display text-6xl font-extrabold leading-none tracking-tight text-[#111315] dark:text-white sm:text-7xl">
              {initials}
            </span>
            <span className="font-mono text-[11px] text-[#5C646E] dark:text-[#9CA3AF]">
              Lahore · PK
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

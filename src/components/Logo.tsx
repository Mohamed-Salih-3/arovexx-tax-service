import { COMPANY_CONFIG } from '../data/companyConfig.ts';

interface LogoProps {
  className?: string;
  isLight?: boolean;
}

export function Logo({ className = '', isLight = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={COMPANY_CONFIG.logoUrl}
        alt="Arovexx Tax Service official ATS logo"
        className={`object-contain w-auto transition-opacity duration-200 ${
          isLight
            ? 'h-[42px] sm:h-[46px] md:h-[50px] lg:h-[52px]'
            : 'h-[38px] sm:h-[42px] md:h-[48px] lg:h-[52px]'
        }`}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}


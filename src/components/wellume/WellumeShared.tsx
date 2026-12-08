import { Wind } from 'lucide-react';
import wellumeLogo from '../../../assets/wellume-logo.png';

interface StoreButtonProps {
  variant: 'primary' | 'dark' | 'light';
  label: string;
}

/** App Store download pill button. */
export function AppStoreButton({ variant, label }: StoreButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'wl-btn-primary'
      : variant === 'light'
        ? 'wl-btn-light'
        : 'wl-btn-dark';

  return (
    <a
      href="https://apps.apple.com"
      target="_blank"
      rel="noreferrer"
      className={`${variantClass} gap-2.5`}
    >
      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

/** Google Play download pill button. */
export function GooglePlayButton({ variant, label }: StoreButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'wl-btn-primary'
      : variant === 'light'
        ? 'wl-btn-light'
        : 'wl-btn-dark';

  return (
    <a
      href="https://play.google.com"
      target="_blank"
      rel="noreferrer"
      className={`${variantClass} gap-2.5`}
    >
      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.27v13.46c0 .82.68 1.43 1.47 1.34l11.64-6.42L4.65 4.03c-.76-.15-1.65.34-1.65 1.24zM17.47 12l3.41-1.88c.84-.46.84-1.78 0-2.24l-3.41-1.88L15.35 12l2.12 2.12zM4.65 4.03l11.47 7.97L4.65 19.97l11.47-7.97z" />
        <path d="M5.25 3.03l11.64 6.42 2.12-2.12-12.29-6.8c-.85-.47-1.93.18-1.93 1.16l.46 1.34z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

interface FooterLink {
  label: string;
  href: string;
  route?: string;
}

interface WellumeFooterProps {
  links: FooterLink[];
  onNavigate?: (path: string) => void;
}

/** Shared compact footer for all standalone /wellume routes. */
export function WellumeFooter({ links, onNavigate }: WellumeFooterProps) {
  const handleBrandOrLink = (e: React.MouseEvent<HTMLAnchorElement>, route?: string) => {
    if (route && onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <footer className="bg-[#A81449] text-white py-10 md:py-12">
      <div className="wl-wrap space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <a
            href={onNavigate ? '/wellume' : '#top'}
            onClick={(e) => handleBrandOrLink(e, onNavigate ? '/wellume' : undefined)}
            className="flex items-center gap-3 text-white no-underline"
          >
            <img
              src={wellumeLogo}
              alt="wellume icon"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg"
            />
            <div>
              <span className="wl-body font-semibold tracking-tight block leading-none">
                wellume
              </span>
              <span className="wl-small text-white/85 block mt-1">
                Skincare built for your skin and today’s air.
              </span>
            </div>
          </a>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="wl-small text-white/85">Questions or support:</span>
            <a
              href="mailto:hello@varplabs.com"
              className="wl-lead-display text-white underline underline-offset-4 decoration-white/50 hover:decoration-white"
            >
              hello@varplabs.com
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 wl-small text-white/90 pt-2">
          <div className="flex flex-wrap gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleBrandOrLink(e, link.route)}
                className="text-white hover:text-white underline underline-offset-4 decoration-white/40"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#top"
              className="text-white hover:text-white underline underline-offset-4 decoration-white/40"
            >
              Back to top
            </a>
          </div>

          <p className="m-0">
            <Wind size={14} className="inline-block mr-1.5 -mt-0.5" aria-hidden="true" />
            © {new Date().getFullYear()} wellume · Built by Varp Labs.
          </p>
        </div>
      </div>
    </footer>
  );
}

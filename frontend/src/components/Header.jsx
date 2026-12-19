import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Header({ onOpenRFQ }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  const handleQuoteClick = (e) => {
    if (onOpenRFQ) {
      e.preventDefault();
      onOpenRFQ();
    } else {
      navigate('/contact-us');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest border-b border-outline-variant/30">
      {/* Top Meta Bar */}
      <div className="bg-primary text-on-primary border-b border-primary-container px-4 sm:px-margin lg:px-margin-lg">
        {/* Mobile Rolling Carousel / Marquee */}
        <div className="md:hidden overflow-hidden h-9 flex items-center font-label-sm text-label-sm tracking-wider uppercase">
          <div className="animate-marquee items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6 whitespace-nowrap shrink-0" aria-hidden={dup === 1}>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-secondary-fixed-dim">location_on</span>
                  Kolkata, West Bengal, India
                </span>
                <span className="text-outline-variant/40">•</span>
                <span className="text-primary-fixed-dim">
                  Industrial B2B Fastener Manufacturing Since 1990
                </span>
                <span className="text-outline-variant/40">•</span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-secondary-fixed-dim">verified</span>
                  ISO 9001:2015 Registered
                </span>
                <span className="text-outline-variant/40">•</span>
                <span className="text-primary-fixed-dim font-medium">Plant Hours: 09:00 A.M. - 06:30 P.M. IST</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Static Bar */}
        <div className="hidden md:flex max-w-[1408px] mx-auto h-9 items-center justify-between gap-x-3 font-label-sm text-label-sm tracking-wider uppercase">
          <div className="flex items-center gap-space-md">
            <span className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[14px] text-secondary-fixed-dim">location_on</span>
              Kolkata, West Bengal, India
            </span>
            <span className="text-outline-variant/40">|</span>
            <span className="text-primary-fixed-dim">
              Industrial B2B Fastener Manufacturing Since 1990
            </span>
          </div>
          <div className="flex items-center gap-space-lg">
            <span className="flex items-center gap-space-xs font-label-sm">
              <span className="material-symbols-outlined text-[14px] text-secondary-fixed-dim">verified</span>
              ISO 9001:2015 Registered
            </span>
            <span className="text-primary-fixed-dim font-medium">Plant Hours: 09:00 A.M. - 06:30 P.M. IST</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg h-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-space-lg min-w-0">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-space-md focus:outline-none min-h-[44px]">
            <img
              alt="M.M Engineering Works Logo"
              className="h-8 w-auto object-contain shrink-0"
              src="/logo.png"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-[14px] sm:text-headline-sm text-primary tracking-tight font-bold uppercase leading-none truncate">
                M.M Engineering Works
              </span>
              <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-semibold mt-0.5">
                Estd. 1990 • Kolkata
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-space-lg h-full">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `h-full inline-flex items-center font-label-lg text-label-lg transition-colors ${isActive
                  ? 'text-primary border-b-2 border-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-space-md shrink-0">
          <button
            onClick={handleQuoteClick}
            type="button"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-lg py-2.5 rounded-lg border border-secondary transition-colors uppercase tracking-wider font-semibold shadow-sm cursor-pointer"
          >
            Request a Quote
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 text-primary hover:bg-surface-container rounded-lg focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-4 sm:px-margin py-space-md shadow-lg animate-fade-in">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center px-3 py-2 rounded-lg font-label-lg text-label-lg uppercase tracking-wider transition-colors ${isActive
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface hover:bg-surface-container'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleQuoteClick(e);
              }}
              type="button"
              className="sm:hidden mt-2 w-full min-h-[44px] inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-lg py-2.5 rounded-lg border border-secondary transition-colors uppercase tracking-wider font-semibold shadow-sm cursor-pointer"
            >
              Request a Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}


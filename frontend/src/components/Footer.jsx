import { Link } from 'react-router-dom';

export default function Footer({ onOpenRFQ }) {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/40 mt-space-xl lg:mt-space-2xl">
      <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg pt-10 pb-8 lg:pt-space-2xl lg:pb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-space-lg lg:gap-gutter-lg pb-10 lg:pb-space-2xl border-b border-outline-variant/30">
          {/* Col 1: Overview */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="M.M Engineering Works Logo"
                className="h-8 w-auto object-contain shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary font-bold uppercase tracking-tight">
                  M.M Engineering Works
                </span>
                <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider mt-0.5">
                  Metallurgical Precision Since 1990
                </span>
              </div>
            </div>
            <p className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant leading-relaxed">
              Premier Kolkata-based manufacturer and supplier of precision cold-forged industrial fasteners, heavy machine screws, and solid structural rivets engineered to DIN, ISO, and ASTM metallurgical specifications.
            </p>

          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-space-md">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-bold border-l-2 border-secondary pl-space-sm">
              Quick Navigation
            </span>
            <ul className="flex flex-col gap-1 sm:gap-space-xs font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant">
              <li>
                <Link to="/" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-0.5 hover:text-primary transition-colors">
                  Company Overview
                </Link>
              </li>
              <li>
                <Link to="/products" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-0.5 hover:text-primary transition-colors">
                  Product Catalog
                </Link>
              </li>
              {/* <li className="py-0.5">
                <Link to="/gallery" className="hover:text-primary transition-colors">
                  Plant &amp; Testing Gallery
                </Link>
              </li> */}
              <li>
                <Link to="/about-us" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-0.5 hover:text-primary transition-colors">
                  About MM Engineering
                </Link>
              </li>
              {/* <li className="py-0.5">
                <Link to="/testimonials" className="hover:text-primary transition-colors">
                  Client Testimonials
                </Link>
              </li> */}
              <li>
                <Link to="/contact-us" className="inline-flex items-center min-h-[44px] sm:min-h-0 py-0.5 hover:text-primary transition-colors">
                  Contact &amp; Works Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Works & Head Office */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-bold border-l-2 border-secondary pl-space-sm">
              Works &amp; Head Office
            </span>
            <div className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <div className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">factory</span>
                <span>
                  82/1, Raja Ram Mohan Roy Road,<br />
                  (Beside 228A, Gitanjali Apartment),<br />
                  Kolkata - 700008, West Bengal, India
                </span>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">call</span>
                <span>9674661021</span>
                <span>9433293756</span>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">mail</span>
                <a href="mailto:mmeworks10@gmail.com" className="hover:text-primary transition-colors">
                  mmeworks10@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-space-xs pt-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">schedule</span>
                <span>
                  Working Hours:<br />
                  Mon – Sat: 9:00 AM – 6:30 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            &copy; 1990–2026 M.M Engineering Works. All rights reserved. Precision Fastener Manufacturers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-space-md gap-y-1 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
            {onOpenRFQ ? (
              <button onClick={onOpenRFQ} type="button" className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-primary transition-colors cursor-pointer">
                Request RFQ
              </button>
            ) : (
              <Link to="/contact-us" className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-primary transition-colors">
                Request RFQ
              </Link>
            )}
            <span className="text-outline-variant/60">•</span>
            <Link to="/contact-us" className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-primary transition-colors">
              Kolkata Plant Visit
            </Link>
            <span className="text-outline-variant/60">•</span>
            <Link to="/privacy-policy" className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <span className="text-outline-variant/60">•</span>
            <span className="text-primary font-medium">Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


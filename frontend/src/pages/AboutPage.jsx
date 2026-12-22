import { Link } from 'react-router-dom';
import PageCanonical from '../components/PageCanonical';

export default function AboutPage({ onOpenRFQ }) {
  return (
    <div className="flex flex-col w-full">
      <PageCanonical path="/about-us" />
      {/* SECTION 1: HERO & BREADCRUMB */}
      <section className="w-full bg-surface-container-low py-8 sm:py-space-xl">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
              <span>Our Profile &amp; Manufacturing Legacy</span>
            </div>
            <h1 className="font-display-lg text-[28px] leading-[36px] sm:text-[36px] lg:text-display-lg text-primary tracking-tight font-bold">
              Engineering Precision Fasteners Since 1990
            </h1>
            <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant leading-relaxed">
              Based in the industrial manufacturing heartland of Kolkata, M.M Engineering Works has spent over three decades manufacturing high-tensile screws, cold-forged rivets, and custom structural fasteners for India&apos;s leading electrical, appliance, and heavy industrial original equipment manufacturers.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-gutter mt-6 sm:mt-space-xl pt-4 sm:pt-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">
                Founding Year
              </span>
              <span className="font-headline-md text-headline-md text-primary font-bold mt-0.5">1990</span>
              <span className="font-body-sm text-body-sm text-secondary block mt-0.5">35 years continuous service</span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">
                Monthly Capacity
              </span>
              <span className="font-headline-md text-headline-md text-primary font-bold mt-0.5">14.8M+</span>
              <span className="font-body-sm text-body-sm text-secondary block mt-0.5">Fasteners produced monthly</span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">
                Quality Compliance
              </span>
              <span className="font-headline-md text-headline-md text-primary font-bold mt-0.5">ISO 9001</span>
              <span className="font-body-sm text-body-sm text-secondary block mt-0.5">DIN, IS &amp; ASTM certified</span>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">
                Primary Facility
              </span>
              <span className="font-headline-md text-headline-md text-primary font-bold mt-0.5">Kolkata Works</span>
              <span className="font-body-sm text-body-sm text-secondary block mt-0.5">Direct rail &amp; port access</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HIGHLIGHTED OUR STORY */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="bg-surface-container-lowest border-l-4 border-secondary p-5 sm:p-space-xl lg:p-space-2xl rounded-2xl shadow-md relative overflow-hidden">
            {/* Subtle Industrial Watermark / Accent */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none hidden md:flex items-center justify-center">
              <span className="material-symbols-outlined text-[320px] text-primary">precision_manufacturing</span>
            </div>

            <div className="relative z-10 max-w-4xl flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm uppercase tracking-widest font-bold w-fit">
                <span className="material-symbols-outlined text-[16px]">history_edu</span>
                <span>Our Story • Metallurgical Precision Since 1990</span>
              </div>

              <h2 className="font-display-lg text-[24px] leading-[32px] sm:text-[34px] lg:text-display-lg text-primary font-bold tracking-tight">
                From Local Engineering Workshop to Trusted OEM Tier-1 Partner
              </h2>

              <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant leading-relaxed">
                M.M Engineering Works was established in 1990 with a single cold-heading line and a resolute philosophy: uncompromising metallurgical precision. In the decades since, we have steadily expanded our production footprint across the Kolkata industrial manufacturing belt, introducing multi-station cold-formers, automatic rotary thread rollers, optical shadow-graph inspection stations, and precision annealing furnaces.
              </p>

              <p className="font-body-md text-[16px] leading-[25px] sm:text-body-md text-on-surface-variant leading-relaxed">
                Today, our components anchor critical assemblies across India—from high-RPM fan motors and switchgear contact busbars to heavy rolling stock and architectural facade framing. We serve as a direct manufacturer, eliminating middle tiers to pass on tangible cost advantages, shorter lead times, and transparent technical accountability.
              </p>

              <div className="pt-space-md border-t border-outline-variant/30 grid grid-cols-2 sm:grid-cols-4 gap-gutter mt-space-sm">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">verified</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md font-bold text-primary">ISO 9001:2015</span>
                    <span className="font-label-sm text-on-surface-variant">Quality Certified</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">award_star</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md font-bold text-primary">Railways Vendor</span>
                    <span className="font-label-sm text-on-surface-variant">Registered Supplier</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">hub</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md font-bold text-primary">Direct Tier-1</span>
                    <span className="font-label-sm text-on-surface-variant">Zero Middlemen</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">precision_manufacturing</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md font-bold text-primary">±0.02 mm</span>
                    <span className="font-label-sm text-on-surface-variant">Tolerance Standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCTION VALUES & PILLARS */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col max-w-3xl gap-space-xs mb-6 lg:mb-space-xl">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              Core Principles
            </span>
            <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold">
              Engineering Principles That Guide Every Lot
            </h2>
            <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant mt-1">
              Industrial fasteners are tiny components with gigantic responsibility. We treat every manufacturing parameter with rigorous care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">precision_manufacturing</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                Cold Forging Superiority
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Unlike turned screws that cut across grain lines, our cold-heading process rearranges metal fibers unbroken along the fastener body, maximizing shear and tensile strength.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[28px]">verified_user</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                Certified Raw Materials
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                We procure wire rods strictly from accredited primary rolling mills, accompanying every dispatch with complete Mill Test Certificates (MTC 3.1) and heat chemical breakdowns.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">local_shipping</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                Reliable Fulfillment
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                With dedicated buffer inventory and scheduled batch slots, we provide dependable recurring dispatches that keep OEM assembly lines running without costly component starvation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CLIENT TESTIMONIALS */}
      <section id="testimonials" className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface-container-low">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg flex flex-col gap-space-lg lg:gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                Industrial Verification
              </span>
              <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary tracking-tight font-bold">
                Client Testimonials &amp; Field Evaluations
              </h2>
            </div>
            <p className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant max-w-md">
              Feedback sourced directly from quality assurance leads and plant procurement heads managing scheduled delivery streams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between text-outline-variant">
                  <span className="font-label-sm text-label-sm uppercase font-semibold text-secondary">
                    Verified Sourcing Record
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold tracking-wider text-on-surface-variant">
                    TENURE: 8+ YEARS
                  </span>
                </div>
                <blockquote className="font-headline-sm text-headline-sm text-on-surface font-normal italic leading-relaxed text-balance">
                  &ldquo;We have sourced mild steel and brass screws from M.M Engineering Works for our fan assembly line over the past eight years. Their dimensional consistency has minimized assembly downtime significantly.&rdquo;
                </blockquote>
              </div>
              <div className="pt-space-md border-t border-outline-variant/30 flex items-start gap-space-md bg-surface-container-lowest">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[20px]">badge</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg font-bold text-primary">
                    Senior Procurement Manager
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Ceiling &amp; Exhaust Fan Manufacturing Unit • West Bengal
                  </span>
                  <span className="font-label-sm text-label-sm text-outline mt-0.5">
                    Component Spec: MS &amp; Brass Metric Screws
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between text-outline-variant">
                  <span className="font-label-sm text-label-sm uppercase font-semibold text-primary">
                    Quality Assurance Assessment
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold tracking-wider text-on-surface-variant">
                    BATCH RUN: SCHEDULED MONTHLY
                  </span>
                </div>
                <blockquote className="font-headline-sm text-headline-sm text-on-surface font-normal italic leading-relaxed text-balance">
                  &ldquo;Finding consistent tolerance copper rivets for high-current switchgear assemblies was a challenge until we partnered with MM Engineering. Delivery schedules are reliably maintained.&rdquo;
                </blockquote>
              </div>
              <div className="pt-space-md border-t border-outline-variant/30 flex items-start gap-space-md bg-surface-container-lowest">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">account_balance</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg font-bold text-primary">
                    Head of Operations
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Electrical Equipment Fabricator • Kolkata Industrial Area
                  </span>
                  <span className="font-label-sm text-label-sm text-outline mt-0.5">
                    Component Spec: High-Conductivity Electrolytic Solid Copper Rivets
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between text-outline-variant">
                  <span className="font-label-sm text-label-sm uppercase font-semibold text-primary">
                    Tooling &amp; Tolerance Report
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold tracking-wider text-on-surface-variant">
                    DISPATCH VOL: 450K+ UNITS/MO
                  </span>
                </div>
                <blockquote className="font-headline-sm text-headline-sm text-on-surface font-normal italic leading-relaxed text-balance">
                  &ldquo;Their ability to maintain wire diameter accuracy and cleanly formed heads on aluminium rivets has made them our go-to fastener supplier for seasonal production runs.&rdquo;
                </blockquote>
              </div>
              <div className="pt-space-md border-t border-outline-variant/30 flex items-start gap-space-md bg-surface-container-lowest">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[20px]">engineering</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg font-bold text-primary">
                    Production Lead
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Household Appliance Components • Kolkata
                  </span>
                  <span className="font-label-sm text-label-sm text-outline mt-0.5">
                    Component Spec: Annealed Aluminium Solid Rivets
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-secondary"></div>
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between text-outline-variant">
                  <span className="font-label-sm text-label-sm uppercase font-semibold text-secondary">
                    Institutional Contract Review
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold tracking-wider text-on-surface-variant">
                    PARTNER SINCE 2012
                  </span>
                </div>
                <blockquote className="font-headline-sm text-headline-sm text-on-surface font-normal italic leading-relaxed text-balance">
                  &ldquo;Transparent communication regarding batch lead times and reliable metallurgical specs. A valued manufacturing partner since 2012.&rdquo;
                </blockquote>
              </div>
              <div className="pt-space-md border-t border-outline-variant/30 flex items-start gap-space-md bg-surface-container-lowest">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">business_center</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg font-bold text-primary">
                    Works Director
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Industrial Hardware &amp; Assemblies • Durgapur Steel Belt
                  </span>
                  <span className="font-label-sm text-label-sm text-outline mt-0.5">
                    Component Spec: High Tensile &amp; Alloy Fasteners
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="w-full bg-primary text-on-primary py-10 sm:py-space-xl lg:py-space-2xl px-4 sm:px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-lg lg:gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl text-left">
            <div className="flex items-center gap-space-xs text-secondary-fixed-dim">
              <span className="material-symbols-outlined text-[20px]">corporate_fare</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-bold">
                Visit Our Manufacturing Facility
              </span>
            </div>
            <h2 className="font-display-lg text-[26px] leading-[34px] sm:text-[34px] lg:text-display-lg font-bold tracking-tight text-on-primary">
              Evaluate Our Cold Forging Works in Person
            </h2>
            <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-primary-fixed-dim max-w-xl">
              We welcome client engineering and QA audits to inspect our tooling bays, thread rollers, and metallurgy lab at our Kolkata facility.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto shrink-0">
            <Link
              to="/contact-us"
              className="min-h-[44px] inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-xl py-3.5 rounded-lg shadow-sm transition-colors uppercase tracking-wider font-semibold text-center"
            >
              Contact Works Office
            </Link>
            {onOpenRFQ ? (
              <button
                type="button"
                onClick={onOpenRFQ}
                className="min-h-[44px] inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center cursor-pointer"
              >
                Request RFQ
              </button>
            ) : (
              <Link
                to="/contact-us"
                className="min-h-[44px] inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center"
              >
                Request RFQ
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

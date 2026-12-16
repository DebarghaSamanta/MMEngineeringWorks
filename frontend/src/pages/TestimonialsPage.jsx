import { Link } from 'react-router-dom';

export default function TestimonialsPage({ onOpenRFQ }) {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: Page Introduction & Credibility Bar */}
      <section className="w-full bg-surface-container-low py-space-2xl px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
            <div className="max-w-3xl flex flex-col gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="w-2.5 h-2.5 bg-secondary rounded-[1px]"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                  Institutional Trust &amp; Partnerships
                </span>
              </div>
              <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-bold">
                Trusted by Our Industrial Partners
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-space-xs">
                Building lasting business relationships through dependable manufacturing and consistent service across three decades of heavy precision cold forging.
              </p>
            </div>
            <div className="hidden lg:flex flex-col items-end gap-1 text-right">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-semibold">
                Vendor Registry Code
              </span>
              <span className="font-headline-sm text-headline-sm text-primary font-bold tracking-tight">
                WB-IND-OEM/95-042
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Class 1 Industrial Fastener Foundry
              </span>
            </div>
          </div>

          {/* Credibility Bar */}
          <div className="w-full bg-surface-container-lowest p-space-lg rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
              <div className="flex items-center gap-space-md py-space-xs md:py-0 md:pr-space-md">
                <div className="w-12 h-12 bg-surface-container flex items-center justify-center shrink-0 rounded-lg text-primary">
                  <span className="material-symbols-outlined text-[26px]">history_edu</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    30 Years Continuous
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Uninterrupted B2B Manufacturing in Kolkata
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-md py-space-xs md:py-0 md:px-space-md">
                <div className="w-12 h-12 bg-surface-container flex items-center justify-center shrink-0 rounded-lg text-secondary">
                  <span className="material-symbols-outlined text-[26px]">precision_manufacturing</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    OEMs &amp; Tier-1 Assemblers
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Direct Supplier to Core Engineering Verticals
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-md py-space-xs md:py-0 md:pl-space-md">
                <div className="w-12 h-12 bg-surface-container flex items-center justify-center shrink-0 rounded-lg text-primary">
                  <span className="material-symbols-outlined text-[26px]">hub</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    Howrah &amp; Kolkata Works
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Strategically Situated for Eastern Freight Corridors
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Industrial Client & Partner Showcase */}
      <section className="w-full py-space-2xl px-margin lg:px-margin-lg bg-surface">
        <div className="max-w-[1408px] mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                Enterprise Client Ecosystem
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Sectors &amp; Assembly Verticals Supplied
              </h2>
            </div>
            <div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[18px] text-secondary">verified</span>
              Institutional Non-Disclosure Compliance Maintained
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {/* Sector 1 */}
            <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <span className="font-label-sm text-label-sm uppercase font-bold text-outline">SEC / 01</span>
                <span className="material-symbols-outlined text-primary text-[28px]">electric_bolt</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">Electrical Appliances</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Ceiling fan units &amp; domestic appliance assemblers
                </span>
              </div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                <span>DIN 7985 / IS 1364</span>
              </div>
            </div>

            {/* Sector 2 */}
            <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <span className="font-label-sm text-label-sm uppercase font-bold text-outline">SEC / 02</span>
                <span className="material-symbols-outlined text-secondary text-[28px]">wind_power</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">Fan Motor Builders</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Induction motor and rotor stator laminations
                </span>
              </div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                <span>High Tensile MS Fasteners</span>
              </div>
            </div>

            {/* Sector 3 */}
            <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <span className="font-label-sm text-label-sm uppercase font-bold text-outline">SEC / 03</span>
                <span className="material-symbols-outlined text-primary text-[28px]">settings_input_component</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">Switchgear Units</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Substation &amp; distribution board panels
                </span>
              </div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                <span>Electrolytic Copper Rivets</span>
              </div>
            </div>

            {/* Sector 4 */}
            <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <span className="font-label-sm text-label-sm uppercase font-bold text-outline">SEC / 04</span>
                <span className="material-symbols-outlined text-secondary text-[28px]">construction</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">General Engineering</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Conveyor hardware &amp; chassis fabrication
                </span>
              </div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                <span>Custom Turned Pins &amp; Bolts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Customer Testimonials & Case Notes */}
      <section className="w-full py-space-2xl px-margin lg:px-margin-lg bg-surface-container-low">
        <div className="max-w-[1408px] mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
                Industrial Verification
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                Procurement Records &amp; Field Evaluations
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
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
                  &ldquo;We have sourced mild steel and brass screws from MM Engineering Works for our fan assembly line over the past eight years. Their dimensional consistency has minimized assembly downtime significantly.&rdquo;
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
                    Component Spec: MS &amp; Brass Metric Screws, DIN 7981 / 7982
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
                    Electrical Equipment Fabricator • Howrah Industrial Area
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
                    Component Spec: Annealed Aluminium Solid Rivets DIN 660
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
                    Component Spec: Grade 8.8 High Tensile &amp; Alloy Fasteners
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Foundations of Long-Term Business Relationships */}
      <section className="w-full py-space-2xl px-margin lg:px-margin-lg bg-surface">
        <div className="max-w-[1408px] mx-auto flex flex-col gap-space-xl">
          <div className="flex flex-col max-w-3xl gap-space-xs">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              Institutional Principles
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
              Foundations of Long-Term Business Relationships
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              B2B manufacturing relationships are sustained by transparent commercial structures, repeatable metallurgical discipline, and unconditional adherence to agreed tolerances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Principle 1 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">handshake</span>
                  </span>
                  <span className="font-label-sm text-label-sm text-outline font-semibold tracking-wider">
                    PILLAR 01
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">
                  Long-term Partnerships
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Direct access to manufacturing heads without multi-tier intermediaries. We construct stable recurring fulfillment schedules that align directly with OEM production cycles and buffer stock requirements.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                  Key Protocol
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Dedicated production slots reserved for ongoing contracts.
                </span>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[22px]">assignment_turned_in</span>
                  </span>
                  <span className="font-label-sm text-label-sm text-outline font-semibold tracking-wider">
                    PILLAR 02
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">
                  Industrial B2B Relationships
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Straightforward commercial terms, rapid pre-dispatch sample evaluations, and complete batch testing records provided with every freight consignment. Clear documentation from quote to dispatch note.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                  Key Protocol
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Material Test Certificates (MTC) supplied per batch.
                </span>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="bg-surface-container-lowest p-space-xl rounded-lg shadow-sm flex flex-col justify-between gap-space-lg">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">precision_manufacturing</span>
                  </span>
                  <span className="font-label-sm text-label-sm text-outline font-semibold tracking-wider">
                    PILLAR 03
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold">
                  Manufacturing Reliability
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Established multi-stage cold heading tooling, scheduled machine calibration cycles, and strict raw material wire rod sourcing exclusively from verified primary rolling mills.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                  Key Protocol
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Zero compromise on tensile, shear, and thread tolerances.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Final Call-to-Action */}
      <section className="w-full bg-primary text-on-primary py-space-2xl px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl text-left">
            <div className="flex items-center gap-space-xs text-secondary-fixed-dim">
              <span className="material-symbols-outlined text-[20px]">corporate_fare</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-bold">
                New Account Procurement
              </span>
            </div>
            <h2 className="font-display-lg text-display-lg font-bold tracking-tight text-on-primary">
              Let&apos;s Build a Reliable Business Relationship
            </h2>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-xl">
              Whether you need high-volume scheduled shipments or a reliable backup fastener manufacturer in eastern India, our team is ready to assist.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto shrink-0">
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-xl py-3.5 rounded-lg shadow-sm transition-colors uppercase tracking-wider font-semibold text-center"
            >
              Contact Us
            </Link>
            {onOpenRFQ ? (
              <button
                type="button"
                onClick={onOpenRFQ}
                className="inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center cursor-pointer"
              >
                Request Technical RFQ
              </button>
            ) : (
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center"
              >
                Request Technical RFQ
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


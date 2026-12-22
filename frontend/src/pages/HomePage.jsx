import { Link } from 'react-router-dom';

export default function HomePage({ onOpenRFQ }) {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO */}
      <section className="w-full bg-surface py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 flex flex-col gap-space-md lg:gap-space-lg">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container-high w-fit rounded">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                  M.M Engineering Works • Kolkata Since 1990
                </span>
              </div>
              <div className="flex flex-col gap-space-sm">
                <h1 className="font-display-lg text-[30px] leading-[38px] sm:text-[38px] sm:leading-[46px] lg:text-display-lg text-primary tracking-tight font-bold">
                  Precision Screws &amp; Rivets.<br />
                  <span className="text-secondary">Engineered for Every Scale.</span>
                </h1>
                <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant max-w-2xl">
                  From small custom lots to high-volume OEM production, M.M Engineering Works manufactures varied sizes on demand using quality-tested wires, Punjab-sourced precision dies, and supreme protective oils—serving fan manufacturing, electrical appliances, industrial assembly, plastic tools, transportation, and cooking utensils industries with fast delivery across states.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-space-md pt-space-xs">
                <Link
                  to="/products"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg px-space-xl py-3 rounded-lg shadow-sm transition-colors"
                >
                  Explore Our Products
                  <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  to="/contact-us"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-surface-container-lowest hover:bg-surface-container text-primary font-label-lg text-label-lg px-space-xl py-3 rounded-lg shadow-sm transition-colors border border-outline-variant/30"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Clean Hero Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative h-60 sm:h-80 lg:h-[380px] rounded-xl lg:rounded-r-xl lg:rounded-l-none overflow-hidden shadow-md bg-gradient-to-br from-secondary-fixed/50 via-surface-container-low to-secondary-fixed/30 lg:[clip-path:polygon(12%_0%,100%_0%,100%_100%,0%_100%)]">
                <img
                  className="w-full h-full object-cover"
                  alt="Precision engineered machine screws and solid rivets"
                  src="/products/DEB_7437.webp"
                />
              </div>
            </div>
          </div>

          {/* Key Manufacturing Advantages Grid */}
          <div className="mt-8 lg:mt-space-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-primary text-on-primary rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim font-bold">
                Sizes &amp; Quantities
              </span>
              <p className="font-body-sm text-[15px] leading-relaxed text-on-primary/95">
                Varied sizes available on demand across Metric, Imperial &amp; BA—supporting both small batches and huge bulk orders.
              </p>
            </div>
            <div className="bg-secondary text-on-secondary rounded-xl p-5 shadow-sm flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-bold">
                Multi-State Dispatch
              </span>
              <p className="font-body-sm text-[15px] leading-relaxed text-on-secondary/95">
                Fast, reliable delivery across states so OEMs and industrial plants receive their fasteners right on schedule.
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                Wires &amp; Punjab Dies
              </span>
              <p className="font-body-sm text-[15px] leading-relaxed text-on-surface-variant">
                Manufactured with quality-tested wires and high-precision dies sourced from Punjab for sharp threads and uniform heads.
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/30 flex flex-col gap-2">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                2+ Year Rust Shield
              </span>
              <p className="font-body-sm text-[15px] leading-relaxed text-on-surface-variant">
                Treated with supreme-quality industrial oils that prevent rust for at least 2 years when stored away from rain, with both plated and non-plated versions available on customer demand.
              </p>
            </div>
          </div>

          {/* Trust Metrics Strip */}
          <div className="mt-8 lg:mt-space-xl bg-surface-container-low rounded-xl px-4 sm:px-space-lg py-5 lg:py-space-lg shadow-sm border border-outline-variant/30">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
              <div className="flex flex-col items-center text-center py-3 md:py-0 px-space-md">
                <span className="font-display-lg text-[28px] leading-[34px] sm:text-[36px] lg:text-display-lg text-primary font-bold lg:leading-none">1990</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  Established
                </span>
                <span className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant mt-0.5">35+ Years Continuous Output</span>
              </div>
              <div className="flex flex-col items-center text-center py-3 md:py-0 px-space-md">
                <span className="font-display-lg text-[28px] leading-[34px] sm:text-[36px] lg:text-display-lg text-primary font-bold lg:leading-none">Pan-India</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  B2B Distribution
                </span>
                <span className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant mt-0.5">Direct OEM Freight Networks</span>
              </div>
              <div className="flex flex-col items-center text-center py-3 md:py-0 px-space-md">
                <span className="font-display-lg text-[28px] leading-[34px] sm:text-[36px] lg:text-display-lg text-primary font-bold lg:leading-none">5 Core</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  Engineering Alloys
                </span>
                <span className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant mt-0.5">Stainless Steel, Mild Steel, Aluminium, Brass &amp; Copper</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PRODUCT CATEGORIES */}
      <section className="w-full bg-surface py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 lg:mb-space-xl gap-space-md">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                Standard &amp; Custom Fasteners
              </span>
              <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold mt-1">
                Core Product Categories
              </h2>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter lg:gap-gutter-lg">
            {/* Category 1: Industrial Screws */}
            <div className="bg-surface-container-lowest rounded-xl p-4 sm:p-space-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-space-sm mb-space-md">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[24px]">construction</span>
                    <span className="font-headline-lg text-headline-lg text-primary font-bold">Industrial Screws</span>
                  </div>
                  <span className="px-2 py-0.5 bg-primary/10 text-primary font-label-sm text-label-sm rounded font-semibold uppercase">
                    Category 01
                  </span>
                </div>
                <div className="w-full h-56 bg-surface-container-low rounded-lg overflow-hidden mb-space-md">
                  <img
                    className="w-full h-full object-cover"
                    alt="Precision industrial machine screws in stainless steel and brass"
                    src="/products/DEB_7434.webp"
                  />
                </div>

                <div className="space-y-2 mb-space-lg">
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Machine Screws (Phillips, Round, Pan, CSK, Cheese, Washer Head)</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Up to 2&quot; Long</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Imperial, Metric &amp; BA Sizes</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">5/32&quot;, 3/16&quot;, 1/4&quot; • M4, M5, M6 • 2BA, 4BA</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Stainless Steel Screw Fasteners</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Corrosion-Resistant</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-space-lg">

                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Mild Steel
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Copper &amp; Brass
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Stainless Steel
                  </span>
                </div>
              </div>
              <Link
                to="/products"
                className="min-h-[44px] inline-flex items-center justify-between w-full p-space-md bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors font-label-lg text-label-lg font-semibold"
              >
                <span>Explore Screws Catalog</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </div>

            {/* Category 2: Industrial Rivets */}
            <div className="bg-surface-container-lowest rounded-xl p-4 sm:p-space-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-space-sm mb-space-md">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[24px]">hardware</span>
                    <span className="font-headline-lg text-headline-lg text-primary font-bold">Industrial Rivets</span>
                  </div>
                  <span className="px-2 py-0.5 bg-primary/10 text-primary font-label-sm text-label-sm rounded font-semibold uppercase">
                    Category 02
                  </span>
                </div>
                <div className="w-full h-56 bg-surface-container-low rounded-lg overflow-hidden mb-space-md">
                  <img
                    className="w-full h-full object-cover"
                    alt="Solid and semi-tubular rivets"
                    src="/products/DEB_7404.webp"
                  />
                </div>

                <div className="space-y-2 mb-space-lg">
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Rivets (Round , Dome, Pan, CSK, Cheese Head)</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Premium Fastening</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Semi-Tubular Rivets</span>

                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Protective Surface Plating</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Zinc &amp; Nickel Coated</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-space-lg">
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Aluminium
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Mild Steel
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Copper
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Brass
                  </span>
                </div>
              </div>
              <Link
                to="/products"
                className="min-h-[44px] inline-flex items-center justify-between w-full p-space-md bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors font-label-lg text-label-lg font-semibold"
              >
                <span>Explore Rivets Catalog</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MANUFACTURING & QUALITY PROTOCOLS */}
      <section className="w-full bg-surface-container-lowest py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-md">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                In-House Infrastructure
              </span>
              <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold mt-1">
                Manufacturing &amp; Quality Protocols
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant mt-space-sm leading-relaxed max-w-3xl">
                Our manufacturing process runs from cold press header machines to two-roll flat thread generators, with screw driver head cutting also readily available in-house.
              </p>
            </div>


            {/* 4 Infrastructure Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md pt-space-xs">
              {/* Cap 1 */}
              <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-[18px]">build</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Cold Heading Bay</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  High-speed 1-die 2-blow and multi-station cold heading machinery enabling cold wire head upsetting without material fracture.
                </p>
              </div>

              {/* Cap 2 */}
              <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-[18px]">rotate_right</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Thread Rolling Units</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Reciprocating flat die that press metallurgical fibers into uninterrupted helical profiles.
                </p>
              </div>

              {/* Cap 3 */}
              <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-[18px]">layers</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Zinc &amp; Nickel Plating</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Protective plating in zinc and Nickel coating to preserve the metallic shine, prevent oxidation, and increase the working life of rivets and fasteners.
                </p>
              </div>

              {/* Cap 4 */}
              <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                  <span className="material-symbols-outlined text-[18px]">heat_pump</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Annealing &amp; Stress Relief</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Controlled atmosphere heat treatment to maintain uniform rivet head malleability during downstream assembly impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MATERIALS WE WORK WITH */}
      <section className="w-full bg-surface-container-low py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="mb-6 lg:mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Metallurgical Range
            </span>
            <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold mt-1">
              Materials We Work With
            </h2>
            <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant max-w-2xl mt-space-xs">
              Each alloy is selected for defined ductility, shear yield, corrosion behavior, and electro-conductive capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter">
            {/* 1. Stainless Steel */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mb-space-sm">
                  <span className="material-symbols-outlined text-[20px]">shield</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Stainless Steel</h3>
                <div className="inline-block px-2 py-0.5 bg-secondary/15 text-secondary font-label-sm text-label-sm rounded font-semibold mt-1 mb-space-sm">
                  SS 304 / SS 316
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Exceptional resistance against atmospheric and marine corrosion. Non-galling and suitable for clean environments and chemical hardware.
                </p>
              </div>
            </div>

            {/* 2. Mild Steel */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mb-space-sm">
                  <span className="material-symbols-outlined text-[20px]">architecture</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Mild Steel</h3>
                <div className="inline-block px-2 py-0.5 bg-secondary/15 text-secondary font-label-sm text-label-sm rounded font-semibold mt-1 mb-space-sm">
                  Gr 4.6 • Gr 8.8
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  High tensile strength structural fastener base. Dependable cold-forming characteristics for heavy joint clamping loads.
                </p>
              </div>
            </div>

            {/* 3. Aluminium */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mb-space-sm">
                  <span className="material-symbols-outlined text-[20px]">clock_loader_40</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Aluminium</h3>
                <div className="inline-block px-2 py-0.5 bg-secondary/15 text-secondary font-label-sm text-label-sm rounded font-semibold mt-1 mb-space-sm">
                  Al 1050 • 6061
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Ultra lightweight and malleable for fast deformation clinching without crack propagation. Ideal for fan blade hubs and aerospace panels.
                </p>
              </div>
            </div>

            {/* 4. Copper */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mb-space-sm">
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Copper</h3>
                <div className="inline-block px-2 py-0.5 bg-secondary/15 text-secondary font-label-sm text-label-sm rounded font-semibold mt-1 mb-space-sm">
                  ETP Grade Cu
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Premier electrical conductivity and non-magnetic operation. Essential for switchgear, grounding busbars, and heating elements.
                </p>
              </div>
            </div>

            {/* 5. Brass */}
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary mb-space-sm">
                  <span className="material-symbols-outlined text-[20px]">settings_input_composite</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold">Brass</h3>
                <div className="inline-block px-2 py-0.5 bg-secondary/15 text-secondary font-label-sm text-label-sm rounded font-semibold mt-1 mb-space-sm">
                  CuZn39Pb3 / MS-58
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Low friction index, non-sparking, and visually aesthetic. Extensively machined into terminal blocks, panel mounts, and water fittings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: KEY INDUSTRIES & APPLICATIONS */}
      <section className="w-full bg-surface py-6 sm:py-8 lg:py-10">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Applied Engineering
            </span>
            <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold mt-1">
              Key Industries &amp; Applications
            </h2>
            <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant mt-space-xs">
              Powering India&apos;s leading consumer appliance and engineering plants with high-yield fastening units.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Industry 1 */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase mb-space-sm">
                  Application 01
                </span>
                <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-sm">
                  Fan Manufacturing
                </h3>
                <ul className="space-y-2 text-on-surface font-body-sm text-body-sm">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Machine screws (Pan, CSK, Cheese, Phillips, Round, Washer Head) in Mild Steel up to 2&quot; long.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Solid and semi-tubular rivets with zinc or brass plating for vibration-resistant fan assembly.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                  Primary Alloys
                </span>
                <span className="font-label-md text-label-md text-primary font-medium">
                  Aluminium • Mild Steel (Zinc / Brass Plated)
                </span>
              </div>
            </div>

            {/* Industry 2 */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase mb-space-sm">
                  Application 02
                </span>
                <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-sm">
                  Electrical Appliances
                </h3>
                <ul className="space-y-2 text-on-surface font-body-sm text-body-sm">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Copper and Brass machine screws (M4–M6, 5/32&quot;, 3/16&quot;, 1/4&quot;, 2BA, 4BA) for conductive terminals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Solid copper &amp; brass rivets plus stainless steel screw fasteners for corrosion-free switchgear.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                  Primary Alloys
                </span>
                <span className="font-label-md text-label-md text-primary font-medium">
                  Brass • Copper • Stainless Steel
                </span>
              </div>
            </div>

            {/* Industry 3 */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase mb-space-sm">
                  Application 03
                </span>
                <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-sm">
                  Industrial Assembly
                </h3>
                <ul className="space-y-2 text-on-surface font-body-sm text-body-sm">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Stainless steel screw fasteners and mild steel machine screws across Metric, Imperial, and BA sizes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">check_circle</span>
                    <span>Solid precision rivets (Round/Dome, Pan, CSK, Cheese) &amp; semi-tubular rivets for premium fastening.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                  Primary Alloys
                </span>
                <span className="font-label-md text-label-md text-primary font-medium">
                  Stainless Steel • Mild Steel • Aluminium
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CALL TO ACTION */}
      <section className="w-full bg-primary text-on-primary py-8 sm:py-10 lg:py-12 px-4 sm:px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-lg lg:gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl text-left">
            <div className="flex items-center gap-space-xs text-secondary-fixed-dim">
              <span className="material-symbols-outlined text-[20px]">precision_manufacturing</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-bold">
                B2B Sourcing Partner
              </span>
            </div>
            <h2 className="font-display-lg text-[26px] leading-[34px] sm:text-[34px] lg:text-display-lg font-bold tracking-tight text-on-primary">
              Ready to Source High-Yield Fasteners for Your Plant?
            </h2>
            <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-primary-fixed-dim max-w-xl">
              Connect with our Kolkata engineering sales desk for quotation schedules, batch lead times, and initial sample dispatch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto shrink-0">
            <Link
              to="/contact-us"
              className="min-h-[44px] inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-xl py-3.5 rounded-lg shadow-sm transition-colors uppercase tracking-wider font-semibold text-center"
            >
              Contact Sales Desk
            </Link>
            {onOpenRFQ ? (
              <button
                type="button"
                onClick={onOpenRFQ}
                className="min-h-[44px] inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center cursor-pointer"
              >
                Request Quotation
              </button>
            ) : (
              <Link
                to="/contact-us"
                className="min-h-[44px] inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center"
              >
                Request Quotation
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


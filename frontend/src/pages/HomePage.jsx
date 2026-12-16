import { Link } from 'react-router-dom';

export default function HomePage({ onOpenRFQ }) {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO */}
      <section className="w-full bg-surface py-space-xl lg:py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 flex flex-col gap-space-lg">
              <div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container-high w-fit rounded">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">
                  Industrial Fastener Foundry • Kolkata
                </span>
              </div>
              <div className="flex flex-col gap-space-sm">
                <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-bold">
                  Precision Fasteners.<br />
                  <span className="text-secondary">Built for Reliability.</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  Manufacturing quality screws and rivets in a range of materials, shapes and sizes to support heavy industrial requirements across India since 1990.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg px-space-xl py-3 rounded-lg shadow-sm transition-colors"
                >
                  Explore Our Products
                  <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center bg-surface-container-lowest hover:bg-surface-container text-primary font-label-lg text-label-lg px-space-xl py-3 rounded-lg shadow-sm transition-colors border border-outline-variant/30"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Clean Hero Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden shadow-lg border border-outline-variant/30 h-72 sm:h-80 lg:h-[400px] bg-surface-container">
                <img
                  className="w-full h-full object-cover"
                  alt="Precision engineered machine screws and solid rivets"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXfBaBC1ZDMT6cig27vtEmXKw0f8tHMNUcf5gOwnf9VH6NbQkyaleefv7P_Ib5DaQALh5AInJN4iIlqi2mPsWHE_rvHGWRmRDm2f-aXuf_1OJUgyzUSpGj_cGnI9temzXKO4-Xk2E3okEGzS7vonqKMeVriNo9Wgvxv3jyVEZtL5tNtIvvhkZq6E_GQh1UjOoE5IEIT5lYQHb5YYgpxfuNkzwZrOcyR-uaNEox9-oN"
                />
              </div>
            </div>
          </div>

          {/* Trust Metrics Strip */}
          <div className="mt-space-xl bg-surface-container-low rounded-xl px-space-lg py-space-lg shadow-sm border border-outline-variant/30">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
              <div className="flex flex-col items-center text-center py-space-sm md:py-0 px-space-md">
                <span className="font-display-lg text-display-lg text-primary font-bold leading-none">1990</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  Established
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">35+ Years Continuous Output</span>
              </div>
              <div className="flex flex-col items-center text-center py-space-sm md:py-0 px-space-md">
                <span className="font-display-lg text-display-lg text-primary font-bold leading-none">Pan-India</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  B2B Distribution
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Direct OEM Freight Networks</span>
              </div>
              <div className="flex flex-col items-center text-center py-space-sm md:py-0 px-space-md">
                <span className="font-display-lg text-display-lg text-primary font-bold leading-none">5 Core</span>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold mt-1.5">
                  Engineering Alloys
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">SS, MS, Al, Brass &amp; Copper</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PRODUCT CATEGORIES */}
      <section className="w-full bg-surface py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                Standard &amp; Custom Fasteners
              </span>
              <h2 className="font-headline-xl text-headline-xl text-primary font-bold mt-1">
                Core Product Categories
              </h2>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            {/* Category 1: Industrial Screws */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR11JCv0L1F3OHdr3BmY8haQdDnqJB55BVTICR3ee072nlbbWkoAxT1FwtVIEqa8Kd791L4xgq-scsOnI66Kq9WDqDnPXYFLRCVzSQDof9nAEUkxG6-vNvHPOGR9LTESon1OnkErZ5B_YlmInKNVMEFxyZz0OshBFHmb2tc7axfgaECQIbqrnbg95ibtOWL48__if2-l5a7MRjQub8he6oGxoTNqSCDZnDLim5K33g"
                  />
                </div>

                <div className="space-y-2 mb-space-lg">
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Machine Screws (Phillips/Round, Pan, CSK, Cheese)</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Up to 2&quot; Long</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Imperial, Metric &amp; BA Sizes</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">5/32&quot;, 3/16&quot;, 1/4&quot; • M4–M6 • 2BA, 4BA</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Stainless Steel Screw Fasteners</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Corrosion-Resistant</span>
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
                    Copper &amp; Brass
                  </span>
                  <span className="px-2 py-1 bg-surface-container-high text-primary font-label-sm text-label-sm rounded">
                    Stainless Steel
                  </span>
                </div>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center justify-between w-full p-space-md bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors font-label-lg text-label-lg font-semibold"
              >
                <span>Explore Screws Catalog</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </div>

            {/* Category 2: Industrial Rivets */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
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
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgCmYXom3ixPXy8cqM1Esrm3elthok-CKkWJ0oE7Zqcc_YhWd8VyGo7o7nmM8ANF9qoeDWKnjJ4cxo_V2HyHPjP5Vvq3r-FyEkfMk4Hkr54AUBZ6dppZ3-UjLD9CeIyopms2zf88ludqGp9AEYxldFXDnRjllnA0lg-nh9sgsxY56JjzYG7gZ5Cudiup5PWlJS2E9pl5875RWtXE75AacPZmSJaNBRJXZeqiDF5FxF"
                  />
                </div>

                <div className="space-y-2 mb-space-lg">
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Rivets (Round/Dome, Pan, CSK, Cheese Head)</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Premium Fastening</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Semi-Tubular Rivets</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">DIN 7339</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2 bg-surface-container rounded text-on-surface">
                    <span className="font-label-md text-label-md font-medium">Protective Surface Plating</span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold shrink-0">Zinc &amp; Brass Coated</span>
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
                className="inline-flex items-center justify-between w-full p-space-md bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors font-label-lg text-label-lg font-semibold"
              >
                <span>Explore Rivets Catalog</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MANUFACTURING & QUALITY PROTOCOLS */}
      <section className="w-full bg-surface-container-lowest py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            {/* Workshop Image Container */}
            <div className="lg:col-span-5 relative">
              <div className="bg-surface-container-high rounded-xl overflow-hidden shadow-md h-96 lg:h-[540px] relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Industrial cold header machine running in Kolkata fastener workshop"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtp1YUt9v-Pz3HwFbJ5YdOp4NijEAdo0cIDbSNxiAcjsvSIOd5D7DFWpV0HOMT_8-N5s4ktEkqhWFyb2Um-qGuM6NidsoyD86L_9-Q1_Q4ZDoFyLsh9F3rWEq7UfbMGqy7RirVSOE1YqMMoHElrL5aay493guYKWaRJegw5MRWju6xJO9pF9uPtvlPz1cN2gpb9IEwAiqV-lW7IFUw-6ncROTIvHDMUKWcQ5_q6nN-"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim font-bold block mb-1">
                    Howrah &amp; Kolkata Industrial Belt
                  </span>
                  <p className="font-headline-sm text-headline-sm font-semibold">
                    Continuous Multi-Die Cold Forging &amp; High-Speed Thread Generation
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg hidden sm:flex items-center gap-2">
                <span className="material-symbols-outlined text-[24px]">verified</span>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm font-bold uppercase">Manufacturing Unit</span>
                  <span className="font-label-md text-label-md">ISO 9001:2015 Standards</span>
                </div>
              </div>
            </div>

            {/* Manufacturing & Quality Protocols Content */}
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                  In-House Infrastructure
                </span>
                <h2 className="font-headline-xl text-headline-xl text-primary font-bold mt-1">
                  Manufacturing &amp; Quality Protocols
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm leading-relaxed">
                  Our manufacturing process runs from cold press header machines to two-roll circular thread generators, with screw driver head cutting also readily available in-house.
                </p>
              </div>

              {/* Rigorous Inspection Sequence Callout Box */}
              <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-sm">
                <div className="flex items-center gap-space-xs text-primary font-bold font-headline-sm">
                  <span className="material-symbols-outlined text-secondary">verified_user</span>
                  <span>Rigorous Inspection Sequence</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Every production lot undergoes initial sample approval, in-process hourly gauging, and final AQL sampling for tensile failure limits and plating thickness.
                </p>
                <div className="flex items-center gap-2 pt-1 font-label-sm text-label-sm text-secondary font-semibold">
                  <span>Calibration Reports Provided with Bulk Orders</span>
                </div>
              </div>

              {/* 4 Infrastructure Capabilities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
                {/* Cap 1 */}
                <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                  <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                    <span className="material-symbols-outlined text-[18px]">build</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-primary font-bold">Cold Heading Bay</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    High-speed 1-die 2-blow and multi-station cold heading machinery enabling cold wire head upsetting without material fracture.
                  </p>
                </div>

                {/* Cap 2 */}
                <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                  <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                    <span className="material-symbols-outlined text-[18px]">rotate_right</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-primary font-bold">Thread Rolling Units</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Reciprocating flat die and rotary thread rollers that press metallurgical fibers into uninterrupted helical profiles.
                  </p>
                </div>

                {/* Cap 3 */}
                <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                  <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                    <span className="material-symbols-outlined text-[18px]">layers</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-primary font-bold">Zinc &amp; Brass Plating</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Protective plating in zinc and brass coating to preserve the metallic shine, prevent oxidation, and increase the working life of rivets and fasteners.
                  </p>
                </div>

                {/* Cap 4 */}
                <div className="p-space-md bg-surface-container-low rounded-lg flex flex-col gap-space-xs">
                  <div className="w-8 h-8 rounded bg-primary text-on-primary flex items-center justify-center mb-1">
                    <span className="material-symbols-outlined text-[18px]">heat_pump</span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-primary font-bold">Annealing &amp; Stress Relief</h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Controlled atmosphere heat treatment to maintain uniform rivet head malleability during downstream assembly impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MATERIALS WE WORK WITH */}
      <section className="w-full bg-surface-container-low py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Metallurgical Range
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary font-bold mt-1">
              Materials We Work With
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-space-xs">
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
              <div className="mt-space-md pt-space-xs bg-surface-container-low p-2 rounded text-on-surface">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Finish</span>
                <span className="font-body-sm text-body-sm font-semibold">Passivated • Bright</span>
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
              <div className="mt-space-md pt-space-xs bg-surface-container-low p-2 rounded text-on-surface">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Coating</span>
                <span className="font-body-sm text-body-sm font-semibold">Zinc Plated • Black Oxide</span>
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
              <div className="mt-space-md pt-space-xs bg-surface-container-low p-2 rounded text-on-surface">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Property</span>
                <span className="font-body-sm text-body-sm font-semibold">Thermal Conductive</span>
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
              <div className="mt-space-md pt-space-xs bg-surface-container-low p-2 rounded text-on-surface">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Application</span>
                <span className="font-body-sm text-body-sm font-semibold">Zero Sparks • Grounding</span>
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
              <div className="mt-space-md pt-space-xs bg-surface-container-low p-2 rounded text-on-surface">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Tolerance</span>
                <span className="font-body-sm text-body-sm font-semibold">Fine Lathe Turned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: KEY INDUSTRIES & APPLICATIONS */}
      <section className="w-full bg-surface py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Applied Engineering
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary font-bold mt-1">
              Key Industries &amp; Applications
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              Powering India&apos;s leading consumer appliance and engineering plants with high-yield fastening units.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Industry 1 */}
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="h-48 w-full bg-surface-container relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Fan manufacturing assembly line"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIU9AQm82_UqocIOOmwZfWni_U4H9cS7qVL21wQ2eyqZQYeimKBg_fliX7UAcmeviXBiFA57RcFUZTyCwKnV4OUmtP04zWTHFNmc_oNVJuawpnP4kONwBKFIKdYZwAv4OaRiBGjAlwSETWERWzf5QZLLijJDjNm2cAnxvbaXlkCtr2Rg8NyCupPPT0SrWUnfpRZ6P5yk47T1xeu1UYp746H4xQirMNhq4Uz3v9YMGw"
                />
                <div className="absolute top-3 left-3 bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase">
                  Application 01
                </div>
              </div>
              <div className="p-space-lg flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-xs">
                    Fan Manufacturing
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    Critical high-vibration fastening solutions for ceiling fans, exhaust fans, and heavy industrial blowers.
                  </p>
                  <ul className="space-y-1.5 text-on-surface font-body-sm text-body-sm">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Motor casing assembly screws</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Aluminium blade mounting rivets</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Downrod securement fasteners</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                  <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                    Primary Alloys
                  </span>
                  <span className="font-label-md text-label-md text-primary font-medium">
                    Aluminium 6061 • Mild Steel Zinc
                  </span>
                </div>
              </div>
            </div>

            {/* Industry 2 */}
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="h-48 w-full bg-surface-container relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Electrical switchgear panel and circuit breaker enclosure"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp1UVyiwQQ9MuLWrzsc_JIvI4xTytYWh5VCpVGtgZCVqRGlgHAjNPDTd5C0VFzceoxytw7KizbJEWaBxShVG38vAWYpthULCl0AQFlXT2ohH1_MEiswMtqjWlC5Zut3fGyDyi0Z86NG_-T4AYBFPPCJd27ov6SXaJ65j9yoDDzj_jzMQlylfQC0KHVFt0sS2f2PhHgWW4LlmZapp08UffY0NnaVfUxJee2xfQbYBDI"
                />
                <div className="absolute top-3 left-3 bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase">
                  Application 02
                </div>
              </div>
              <div className="p-space-lg flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-xs">
                    Electrical Appliances
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    Conductive, non-corroding connection hardware engineered to handle steady electrical voltage and heat dissipation.
                  </p>
                  <ul className="space-y-1.5 text-on-surface font-body-sm text-body-sm">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Switchgear terminal brass screws</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Copper grounding link rivets</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Bakelite panel mounting hardware</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                  <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                    Primary Alloys
                  </span>
                  <span className="font-label-md text-label-md text-primary font-medium">
                    Free-cutting Brass • Pure ETP Copper
                  </span>
                </div>
              </div>
            </div>

            {/* Industry 3 */}
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="h-48 w-full bg-surface-container relative">
                <img
                  className="w-full h-full object-cover"
                  alt="Heavy steel mechanical enclosures and automation equipment"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGRJrtcEd2YEPrQ-RoM75fMX5wQhk4Bav8QKMSAmokLSICq120Bxh_vlwtI7d038F0bc04MXmzFYeNfhFEIXcRjG01-Hga-gwPzrrjYXC1RVO-9RJ9d8WQGLQo73R8_OuQ0xPumkLCDWlBieb9WEQz2c_5j6GhUtJrv1cXzIbxZXgFrTeym-K7xeQ3ZiNYaVJAX_RjYxjSOtt-Wf7NwpICn2wpBfjYqG-nfGTJ7B_T"
                />
                <div className="absolute top-3 left-3 bg-primary text-on-primary font-label-sm text-label-sm px-2.5 py-1 rounded font-bold uppercase">
                  Application 03
                </div>
              </div>
              <div className="p-space-lg flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-headline-lg text-headline-lg text-primary font-bold mb-space-xs">
                    Industrial Assembly
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    High tensile fasteners engineered for heavy framework, architectural HVAC ducts, and machinery cabinets.
                  </p>
                  <ul className="space-y-1.5 text-on-surface font-body-sm text-body-sm">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Sheet metal framework self-tappers</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Solid machine structural rivets</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                      <span>Socket head cap locking screws</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-space-md mt-space-md bg-surface-container-low p-2 rounded">
                  <span className="font-label-sm text-label-sm text-secondary font-bold uppercase block">
                    Primary Alloys
                  </span>
                  <span className="font-label-md text-label-md text-primary font-medium">
                    Grade 8.8 MS • Stainless Steel 304
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: GALLERY PREVIEW */}
      <section className="w-full bg-surface-container-lowest py-space-2xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                On-Site Visuals
              </span>
              <h2 className="font-headline-xl text-headline-xl text-primary font-bold mt-1">
                Workshop &amp; Production Floor
              </h2>
            </div>
            {/* <Link
              to="/gallery"
              className="inline-flex items-center gap-2 font-label-lg text-label-lg text-secondary font-semibold hover:text-on-secondary-container transition-colors"
            >
              <span>View Full Plant Gallery</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link> */}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="group relative h-64 rounded-lg overflow-hidden bg-surface-container shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtp1YUt9v-Pz3HwFbJ5YdOp4NijEAdo0cIDbSNxiAcjsvSIOd5D7DFWpV0HOMT_8-N5s4ktEkqhWFyb2Um-qGuM6NidsoyD86L_9-Q1_Q4ZDoFyLsh9F3rWEq7UfbMGqy7RirVSOE1YqMMoHElrL5aay493guYKWaRJegw5MRWju6xJO9pF9uPtvlPz1cN2gpb9IEwAiqV-lW7IFUw-6ncROTIvHDMUKWcQ5_q6nN-"
                alt="Cold Heading Headers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-space-md text-on-primary">
                <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim font-bold">
                  Machinery
                </span>
                <span className="font-headline-sm font-semibold">Cold Heading Bay</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-lg overflow-hidden bg-surface-container shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR11JCv0L1F3OHdr3BmY8haQdDnqJB55BVTICR3ee072nlbbWkoAxT1FwtVIEqa8Kd791L4xgq-scsOnI66Kq9WDqDnPXYFLRCVzSQDof9nAEUkxG6-vNvHPOGR9LTESon1OnkErZ5B_YlmInKNVMEFxyZz0OshBFHmb2tc7axfgaECQIbqrnbg95ibtOWL48__if2-l5a7MRjQub8he6oGxoTNqSCDZnDLim5K33g"
                alt="Thread Rolling Section"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-space-md text-on-primary">
                <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim font-bold">
                  Forming
                </span>
                <span className="font-headline-sm font-semibold">Thread Rolling Line</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-lg overflow-hidden bg-surface-container shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYxy_PfyFYo-30_3TtGbR6Ui-ElKrFVYAadf_Ovu0gRURlFPgivcucVSBMFkgpJF87lUE04-gjVlWhlNe9d-Xc5HvdpmwxTE1Em1LcNESoo9q0P4JV9wmWYAfGaCJ9hNZyz_CJXmM5KXyzE30swGaG39I2EGxXoYYiwjWBioEkFeF8GYdi8MJaFRgzNgOuytePEeoqW0OS0vNSkPswB9mDz4Tamz1K_STQVgJv736c"
                alt="Material Stores & Warehouse"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-space-md text-on-primary">
                <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim font-bold">
                  Storage
                </span>
                <span className="font-headline-sm font-semibold">Wire Coil &amp; Stores</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-lg overflow-hidden bg-surface-container shadow-sm">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgCmYXom3ixPXy8cqM1Esrm3elthok-CKkWJ0oE7Zqcc_YhWd8VyGo7o7nmM8ANF9qoeDWKnjJ4cxo_V2HyHPjP5Vvq3r-FyEkfMk4Hkr54AUBZ6dppZ3-UjLD9CeIyopms2zf88ludqGp9AEYxldFXDnRjllnA0lg-nh9sgsxY56JjzYG7gZ5Cudiup5PWlJS2E9pl5875RWtXE75AacPZmSJaNBRJXZeqiDF5FxF"
                alt="Quality Testing Lab"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-space-md text-on-primary">
                <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim font-bold">
                  Testing
                </span>
                <span className="font-headline-sm font-semibold">Optical QA &amp; Sizing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CALL TO ACTION */}
      <section className="w-full bg-primary text-on-primary py-space-2xl px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl text-left">
            <div className="flex items-center gap-space-xs text-secondary-fixed-dim">
              <span className="material-symbols-outlined text-[20px]">precision_manufacturing</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-bold">
                B2B Sourcing Partner
              </span>
            </div>
            <h2 className="font-display-lg text-display-lg font-bold tracking-tight text-on-primary">
              Ready to Source High-Yield Fasteners for Your Plant?
            </h2>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-xl">
              Connect with our Howrah and Kolkata engineering sales desk for quotation schedules, batch lead times, and initial sample dispatch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto shrink-0">
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-xl py-3.5 rounded-lg shadow-sm transition-colors uppercase tracking-wider font-semibold text-center"
            >
              Contact Sales Desk
            </Link>
            {onOpenRFQ ? (
              <button
                type="button"
                onClick={onOpenRFQ}
                className="inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center cursor-pointer"
              >
                Request Quotation
              </button>
            ) : (
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center bg-primary-container hover:bg-surface-tint text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-lg transition-colors uppercase tracking-wider font-semibold text-center"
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


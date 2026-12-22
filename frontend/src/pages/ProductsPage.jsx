import { Link } from 'react-router-dom';
import PageCanonical from '../components/PageCanonical';

const makeHeadSvg = (headPath) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48" fill="none"><rect x="26" y="22" width="12" height="20" rx="1" fill="#ecefeb" stroke="#00251d" stroke-width="2"/><line x1="28" y1="28" x2="36" y2="28" stroke="#717975" stroke-width="1.5"/><line x1="28" y1="33" x2="36" y2="33" stroke="#717975" stroke-width="1.5"/><line x1="28" y1="38" x2="36" y2="38" stroke="#717975" stroke-width="1.5"/>${headPath}</svg>`
  )}`;

// Single data array for head-type thumbnails; swap `image` strings with real photos later.
// TODO: Confirm actual rivet head types (e.g. Round/Dome, Pan, CSK, Cheese) for the rivet entries below.
const headTypesData = [
  {
    group: 'screws',
    name: 'CSK (Countersunk)',
    description: 'Sits flush with the surface',
    image: makeHeadSvg('<polygon points="14,12 50,12 38,22 26,22" fill="#c5ebdd" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  {
    group: 'screws',
    name: 'Pan Head',
    description: 'Low, wide, rounded top',
    image: makeHeadSvg('<path d="M16 22 L16 17 Q16 11 24 11 L40 11 Q48 11 48 17 L48 22 Z" fill="#c5ebdd" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  {
    group: 'screws',
    name: 'Round Head',
    description: 'High domed top',
    image: makeHeadSvg('<path d="M17 22 A15 15 0 0 1 47 22 Z" fill="#c5ebdd" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  {
    group: 'screws',
    name: 'Cheese Head',
    description: 'Deep, flat-topped cylinder',
    image: makeHeadSvg('<rect x="20" y="8" width="24" height="14" rx="1.5" fill="#c5ebdd" stroke="#00251d" stroke-width="2"/>'),
  },
  {
    group: 'screws',
    name: 'Washer Head',
    description: 'Built-in wide washer flange',
    image: makeHeadSvg('<rect x="11" y="18" width="42" height="4" rx="1" fill="#c5ebdd" stroke="#00251d" stroke-width="2"/><path d="M18 18 L18 14 Q18 9 25 9 L39 9 Q46 9 46 14 L46 18 Z" fill="#c5ebdd" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  // TODO: Confirm actual rivet head types with plant catalog
  {
    group: 'rivets',
    name: 'Round Head',
    description: 'Classic domed rivet head',
    image: makeHeadSvg('<path d="M17 22 A15 15 0 0 1 47 22 Z" fill="#ffdcc3" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  {
    group: 'rivets',
    name: 'CSK Head',
    description: 'Sits flush with the surface',
    image: makeHeadSvg('<polygon points="14,12 50,12 38,22 26,22" fill="#ffdcc3" stroke="#00251d" stroke-width="2" stroke-linejoin="round"/>'),
  },
  {
    group: 'rivets',
    name: 'Flat Head',
    description: 'Low-profile flat bearing top',
    image: makeHeadSvg('<rect x="15" y="14" width="34" height="8" rx="1" fill="#ffdcc3" stroke="#00251d" stroke-width="2"/>'),
  },
];

function HeadTypeRow({ heads, note }) {
  return (
    <div className="space-y-2">
      <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold block">
        Head Types
      </span>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {heads.map((head) => (
          <div
            key={head.name}
            className="bg-surface-container-low rounded p-2 flex flex-col items-center text-center gap-1"
          >
            <img
              src={head.image}
              alt={`${head.name} side-view outline`}
              className="h-10 w-14 object-contain"
            />
            <span className="font-label-sm text-[11px] font-bold text-primary leading-tight">
              {head.name}
            </span>
          </div>
        ))}
      </div>
      {note && (
        <p className="font-label-sm text-label-sm text-on-surface-variant font-medium">
          {note}
        </p>
      )}
    </div>
  );
}

const productsData = [
  {
    id: 1,
    title: 'Machine Screws',
    category: 'screws',
    materials: ['ms', 'cu', 'br'],
    categoryLabel: 'Screws',
    standards: 'Metric • Imperial • BA',
    alloy: 'Alloy: Mild Steel • Copper • Brass',
    description:
      'Precision cold-headed machine screws manufactured in Phillips, Round, Pan, CSK, Cheese, and Washer head formats across Imperial, Metric, and BA thread standards.',
    image: '/products/DEB_7434.webp',
    materialName: 'Mild Steel',
    specs: [
      { label: 'Head Formats:', value: 'Phillips, Round, Pan, CSK, Cheese, Washer Head' },
      { label: 'Imperial Sizes:', value: '5/32", 3/16", 1/4" dia × up to 2" long' },
      { label: 'Metric & BA Sizes:', value: 'M4, M5, M6 (up to 2" long) • 2BA, 4BA' },
      { label: 'Materials:', value: 'Mild Steel, Copper, Brass' },
    ],
  },
  {
    id: 2,
    title: 'Stainless Steel Screw Fasteners',
    category: 'screws',
    materials: ['ss'],
    categoryLabel: 'Screws',
    standards: 'SS 304 / 316 / 410',
    alloy: 'Alloy: Stainless Steel Grade Fasteners',
    description:
      'Corrosion-resistant stainless steel screw fasteners engineered for high durability, clean surface finish, and dependable performance across industrial and outdoor assemblies.',
    image: '/products/DEB_7437.webp',
    materialName: 'Stainless Steel',
    specs: [
      { label: 'Head Formats:', value: 'Phillips, Round, Pan, CSK, Cheese, Washer Head' },
      { label: 'Metric & BA Sizes:', value: 'M4, M5, M6 (up to 2" long) • 2BA, 4BA' },
      { label: 'Imperial Sizes:', value: '5/32", 3/16", 1/4" dia × up to 2" long' },
      { label: 'Key Property:', value: 'High Corrosion & Rust Resistance' },
    ],
  },
  {
    id: 3,
    title: 'Solid Precision Rivets',
    category: 'rivets',
    materials: ['al', 'ms', 'cu', 'br'],
    categoryLabel: 'Rivets',
    standards: 'Premium Fastening',
    alloy: 'Alloy: Aluminium • Mild Steel • Copper • Brass',
    description:
      'Cold-forged solid rivets available in Round/Dome, Pan, CSK, and Cheese head profiles, engineered and widely used for premium fastening applications.',
    image: '/products/DEB_7404.webp',
    materialName: 'Aluminium',
    specs: [
      { label: 'Head Formats:', value: 'Round / Dome, Pan, CSK, Cheese' },
      { label: 'Primary Usage:', value: 'Used for Premium Fastening' },
      { label: 'Materials:', value: 'Aluminium, Mild Steel, Copper, Brass' },
      { label: 'Plating Options:', value: 'Natural, Zinc & Brass Coated' },
    ],
  },
  {
    id: 4,
    title: 'Semi-Tubular Rivets',
    category: 'rivets',
    materials: ['ms', 'al', 'cu', 'br'],
    categoryLabel: 'Rivets',
    standards: 'DIN 7339 / Industrial',
    alloy: 'Alloy: Mild Steel • Aluminium • Copper • Brass',
    description:
      'Hollow-ended semi-tubular rivets requiring reduced upsetting force for fast, clean, and reliable clinching in high-volume industrial fastening lines.',
    image: '/products/DEB_7420.webp',
    materialName: 'Mild Steel',
    specs: [
      { label: 'Rivet Format:', value: 'Semi-Tubular Hollow-Ended' },
      { label: 'Head Profiles:', value: 'Round / Dome, Pan, CSK' },
      { label: 'Materials:', value: 'Mild Steel, Aluminium, Copper, Brass' },
      { label: 'Plating Options:', value: 'Natural, Zinc & Brass Coated' },
    ],
  },
];

const productGalleryImages = [
  {
    src: '/products/DEB_7404.webp',
    title: 'Copper / Brass Dome Head Rivets',
    tag: 'Solid Rivets',
  },
  {
    src: '/products/DEB_7406.webp',
    title: 'Flat & Pan Head Solid Rivets',
    tag: 'Solid Rivets',
  },
  {
    src: '/products/DEB_7409.webp',
    title: 'Round / Dome Head Rivets (Multi-Length)',
    tag: 'Solid Rivets',
    contain: true,
  },
  {
    src: '/products/DEB_7413.webp',
    title: 'Car Brakeshoe Rivet',
    tag: 'Custom Rivets',
  },
  {
    src: '/products/DEB_7418.webp',
    title: 'Precision Dome Head Rivets',
    tag: 'Extrusion Rivet',
  },
  {
    src: '/products/DEB_7420.webp',
    title: 'Semi-Tubular Rivets (Bright Finish)',
    tag: 'Semi-Tubular',
  },
  {
    src: '/products/DEB_7425.webp',
    title: 'Semi-Tubular Rivets (Natural MS)',
    tag: 'Semi-Tubular',
  },
  {
    src: '/products/DEB_7443.webp',
    title: 'Short-Shank Semi-Tubular Rivets',
    tag: 'Semi-Tubular',
  },
  {
    src: '/products/csk.webp',
    title: 'CSK (Countersunk) Phillips Machine Screws',
    tag: 'Machine Screws',
    contain: true,
  },
  {
    src: '/products/image.webp',
    title: 'Washer Head Machine Screws',
    tag: 'Machine Screws',
    contain: true,
  },
  {
    src: '/products/DEB_7432.webp',
    title: 'Pan / Cheese Head Phillips Screws (Zinc)',
    tag: 'Machine Screws',
  },
  {
    src: '/products/DEB_7434.webp',
    title: 'Phillips Round / Pan Head Screws (Yellow Zinc)',
    tag: 'Machine Screws',
  },
  {
    src: '/products/DEB_7437.webp',
    title: 'Stainless Steel / Chrome Phillips Screws',
    tag: 'SS Screws',
  },
  {
    src: '/products/DEB_7445.webp',
    title: 'Slotted CSK & Cheese Head Machine Screws',
    tag: 'Machine Screws',
    contain: true,
  },
];

export default function ProductsPage({ onOpenRFQ }) {
  return (
    <div className="flex flex-col w-full">
      <PageCanonical path="/products" />
      {/* Top Technical Breadcrumbs & Section Title */}
      <section className="w-full bg-surface-container-low py-8 sm:py-space-xl">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-md">
            {/* Technical Meta Bar */}
            <div className="flex flex-wrap items-center justify-start sm:justify-end gap-space-sm font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              <div className="flex items-center gap-space-md font-label-sm">
                <span className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-high text-primary font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> DIN • ISO • IS Compliant
                </span>
                <span className="hidden sm:inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-high text-on-surface-variant">
                  Tolerances: ±0.02 mm Standard
                </span>
              </div>
            </div>

            {/* Section Title & Narrative */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pt-space-xs">
              <div className="lg:col-span-8 flex flex-col gap-space-xs">
                <span className="font-label-md text-label-md text-secondary uppercase tracking-widest font-bold">
                  Standard &amp; Bespoke Fastening Components
                </span>
                <h1 className="font-display-lg text-[30px] leading-[38px] sm:text-[38px] lg:text-display-lg text-primary tracking-tight font-bold">
                  Our Products
                </h1>
                <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant max-w-2xl mt-space-xs">
                  Explore our range of precision-manufactured screws and rivets, available in different materials, shapes and sizes. Engineered for structural rigor, heavy plant operations, and electrical conductivity.
                </p>
              </div>

              {/* Production Capability Stats Widget */}
              <div className="lg:col-span-4 bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm uppercase tracking-wider">
                  <span>Plant Output Capacity</span>
                  <span className="text-secondary font-bold">Cold Forging Lines</span>
                </div>
                <div className="flex items-baseline gap-space-sm">
                  <span className="font-headline-lg text-headline-lg text-primary font-bold">3000kg+</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Per Month Capacity</span>
                </div>
                {/* Precision Micro Sparkline (SVG) */}
                <div className="w-full h-8 pt-1">
                  <svg className="w-full h-full text-secondary" fill="none" preserveAspectRatio="none" viewBox="0 0 200 30">
                    <path d="M0,24 L25,20 L50,22 L75,14 L100,16 L125,9 L150,11 L175,4 L200,6" stroke="currentColor" strokeLinecap="round" strokeWidth="2"></path>
                    <path d="M0,24 L25,20 L50,22 L75,14 L100,16 L125,9 L150,11 L175,4 L200,6 L200,30 L0,30 Z" fill="currentColor" fillOpacity="0.08"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalogue Grid */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex items-center justify-between mb-6 lg:mb-space-lg">
            <div>
              <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-widest">
                Manufacturing Specifications
              </span>
              <h2 className="font-headline-lg text-[22px] leading-[30px] sm:text-headline-lg text-primary font-bold">
                Standard Production Portfolio
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-space-sm font-label-sm text-label-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px] text-secondary">tune</span>
              <span>Showing {productsData.length} Standard B2B Fastener Form Factors</span>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {productsData.map((prod) => (
              <article
                key={prod.id}
                className="product-item flex flex-col bg-surface-container-lowest rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
              >
                <div className="relative w-full h-56 bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt={prod.title}
                    src={prod.image}
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 text-[11px] font-semibold uppercase rounded bg-primary text-on-primary">
                      {prod.categoryLabel}
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-semibold uppercase rounded bg-secondary-fixed text-on-secondary-fixed">
                      {prod.standards}
                    </span>
                  </div>
                </div>
                <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                  <div>
                    <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider mb-1">
                      <span>{prod.alloy}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary font-bold leading-tight">
                      {prod.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                      {prod.description}
                    </p>
                  </div>

                  {prod.id === 1 && (
                    <HeadTypeRow
                      heads={headTypesData.filter((h) => h.group === 'screws')}
                      note="Available with Phillips (cross) drive"
                    />
                  )}
                  {prod.id === 2 && (
                    <p className="font-label-md text-label-md text-secondary font-semibold">
                      Same head types as Machine Screws
                    </p>
                  )}
                  {(prod.id === 3 || prod.id === 4) && (
                    <HeadTypeRow
                      heads={headTypesData.filter((h) => h.group === 'rivets')}
                    />
                  )}

                  {/* Detailed Spec Table */}
                  <div className="bg-surface-container-low rounded p-space-sm space-y-1.5 text-[14px] sm:text-[13px] font-body-sm">
                    {prod.specs.map((s, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-space-sm py-1 sm:py-0.5 border-b border-outline-variant/15 last:border-b-0">
                        <span className="text-on-surface-variant shrink-0">{s.label}</span>
                        <span className="font-semibold text-primary font-mono sm:text-right break-words">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Actual Product Photos Grid */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface-container-low">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 lg:mb-space-xl gap-space-md">
            <div>
              <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-widest">
                Actual Plant Production
              </span>
              <h2 className="font-headline-lg text-[22px] leading-[30px] sm:text-headline-lg text-primary font-bold mt-1">
                Product Showcase &amp; Sample Photographs
              </h2>
            </div>
            <p className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant max-w-md">
              Real photographs of screws, rivets, head profiles, and plated finishes manufactured at our Kolkata facility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
            {productGalleryImages.map((img) => (
              <div
                key={img.src}
                className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col group"
              >
                <div className={`relative h-52 w-full overflow-hidden ${img.contain ? 'bg-[#dce3ec]' : 'bg-surface-container'}`}>
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className={`w-full h-full ${img.contain ? 'object-contain p-1' : 'object-cover'} group-hover:scale-105 transition-transform duration-300`}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[11px] font-semibold uppercase rounded bg-primary/90 text-on-primary">
                    {img.tag}
                  </span>
                </div>
                <div className="p-space-sm px-space-md">
                  <p className="font-label-md text-label-md font-semibold text-primary">
                    {img.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Manufacturing Enquiry Callout Banner */}

    </div>
  );
}


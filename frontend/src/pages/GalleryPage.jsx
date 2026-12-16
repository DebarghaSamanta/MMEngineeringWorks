import { useState } from 'react';
import { Link } from 'react-router-dom';

const galleryItems = [
  {
    id: 1,
    title: 'Cold Heading Machine Bay',
    category: 'machinery',
    categoryLabel: 'Cold Forging',
    description: 'High-speed multi-station cold headers upsetting steel and brass wire coil into precise fastener blanks without fiber breakage.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtp1YUt9v-Pz3HwFbJ5YdOp4NijEAdo0cIDbSNxiAcjsvSIOd5D7DFWpV0HOMT_8-N5s4ktEkqhWFyb2Um-qGuM6NidsoyD86L_9-Q1_Q4ZDoFyLsh9F3rWEq7UfbMGqy7RirVSOE1YqMMoHElrL5aay493guYKWaRJegw5MRWju6xJO9pF9uPtvlPz1cN2gpb9IEwAiqV-lW7IFUw-6ncROTIvHDMUKWcQ5_q6nN-',
  },
  {
    id: 2,
    title: 'Rotary Thread Rolling Line',
    category: 'forming',
    categoryLabel: 'Thread Rolling',
    description: 'Automatic circular and reciprocating flat die thread rollers forming unbroken helical grains for superior tensile resistance.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR11JCv0L1F3OHdr3BmY8haQdDnqJB55BVTICR3ee072nlbbWkoAxT1FwtVIEqa8Kd791L4xgq-scsOnI66Kq9WDqDnPXYFLRCVzSQDof9nAEUkxG6-vNvHPOGR9LTESon1OnkErZ5B_YlmInKNVMEFxyZz0OshBFHmb2tc7axfgaECQIbqrnbg95ibtOWL48__if2-l5a7MRjQub8he6oGxoTNqSCDZnDLim5K33g',
  },
  {
    id: 3,
    title: 'Raw Wire Coil & Material Stores',
    category: 'storage',
    categoryLabel: 'Raw Material',
    description: 'Designated high-tonnage storage racks for certified mild steel, stainless steel, brass, copper, and aluminium wire rods.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYxy_PfyFYo-30_3TtGbR6Ui-ElKrFVYAadf_Ovu0gRURlFPgivcucVSBMFkgpJF87lUE04-gjVlWhlNe9d-Xc5HvdpmwxTE1Em1LcNESoo9q0P4JV9wmWYAfGaCJ9hNZyz_CJXmM5KXyzE30swGaG39I2EGxXoYYiwjWBioEkFeF8GYdi8MJaFRgzNgOuytePEeoqW0OS0vNSkPswB9mDz4Tamz1K_STQVgJv736c',
  },
  {
    id: 4,
    title: 'Optical QA & Shadow-Graph Comparator',
    category: 'testing',
    categoryLabel: 'Metrology Lab',
    description: 'Shadow-graph profile projectors verifying thread flank angles, pitch tolerances, head concentricity, and shank straightness.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgCmYXom3ixPXy8cqM1Esrm3elthok-CKkWJ0oE7Zqcc_YhWd8VyGo7o7nmM8ANF9qoeDWKnjJ4cxo_V2HyHPjP5Vvq3r-FyEkfMk4Hkr54AUBZ6dppZ3-UjLD9CeIyopms2zf88ludqGp9AEYxldFXDnRjllnA0lg-nh9sgsxY56JjzYG7gZ5Cudiup5PWlJS2E9pl5875RWtXE75AacPZmSJaNBRJXZeqiDF5FxF',
  },
  {
    id: 5,
    title: 'Precision Machine Screws & Socket Fasteners',
    category: 'products',
    categoryLabel: 'Finished Product',
    description: 'Stainless steel 304 and 316 machine screws with pan, counter-sunk, and socket head profiles ready for bulk packaging.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXfBaBC1ZDMT6cig27vtEmXKw0f8tHMNUcf5gOwnf9VH6NbQkyaleefv7P_Ib5DaQALh5AInJN4iIlqi2mPsWHE_rvHGWRmRDm2f-aXuf_1OJUgyzUSpGj_cGnI9temzXKO4-Xk2E3okEGzS7vonqKMeVriNo9Wgvxv3jyVEZtL5tNtIvvhkZq6E_GQh1UjOoE5IEIT5lYQHb5YYgpxfuNkzwZrOcyR-uaNEox9-oN',
  },
  {
    id: 6,
    title: 'High-Tensile Hex Socket Cap Fasteners',
    category: 'products',
    categoryLabel: 'Structural Fasteners',
    description: 'Grade 8.8 and 10.9 black oxide cap screws engineered for hydraulic presses, tooling dies, and heavy chassis framing.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdMjEEOfVxisXtyVgNhDLU10BIW9dNxWsaLzOnmZt2hXZv1WAA4TVHyJ5CERWcoKEG3yQU7tyPcSRIdgvAaRRZjxaaQdxDpa5pvunQdkyaZAhKj5bf8Z-2ZqsyV4Cyq5_dTV3R22pMet0NdAb0B8cSJJMe071xqorolSnFQ2_CIeFF7RytLL2VBWXCDdoghzfrp9gfIy9vA1XrUJ0sQh3fmF2gQ0w-RTf9Y9F1s7X4',
  },
  {
    id: 7,
    title: 'Solid Copper & Electrical Rivets Sorting',
    category: 'products',
    categoryLabel: 'Electrical Hardware',
    description: 'Electrolytic copper and brass electrical rivets calibrated for low electrical resistance across distribution switchgear.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa1VRQxFJ8SQJ_nsZvoOFU_QYr0WN6jXY8q85sTudZKhJ7oEOSeT51sDn_5KxImy1B9u2dFWq8NMgHTXhvSG5moVP1sZq1zv75ZOtZKpvhQKvR9tt9wWyKfTROdTbPZBoQSQPr1FVJjpVjLjxbKQork67U1sAaNddbNAMlVGiVs1diFpNzFc9HyjpqBzc_xSzEazT3pMSPwpcMKOTeAV1-hQwOLXgjhlzmPCSRt7e5',
  },
  {
    id: 8,
    title: 'Sheet Metal & Self-Tapping Fastener Line',
    category: 'products',
    categoryLabel: 'Tapping Fasteners',
    description: 'Case-hardened mild steel self-tapping screws with trivalent zinc finish for ducting and sheet metal assembly.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdolMscXacsu77nax4hQHZEOv9U7KYa-05khaJrZ0utKxPLQkDgaznQOSkZ0ZcHJ6URL2UxDpRDP17n8huGHoK1aHrhWo3Yy-SPQ1E4mObw8tNg3Ze6datlCSgKzD3UVJBZFd0fj3MM4e1MdDCYd6v1GExd8zZ9ipuyc5RO7Uwxl8RK1yX6YL0F7BcliFLulc-4H4A_armSK-2NsXqy6mXRZMVt7ol9LdGPvMJeMd7',
  },
];

export default function GalleryPage({ onOpenRFQ }) {
  const [filter, setFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);

  const filteredItems = galleryItems.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
              <span>Visual Inspection &amp; Facilities Tour</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-bold">
              Plant, Machinery &amp; Testing Gallery
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Explore the machinery, automated cold-heading bays, rotary thread rolling lines, and quality verification lab that power MM Engineering Works&apos; precision manufacturing output in Kolkata.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTER & GALLERY GRID */}
      <section className="w-full py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-margin lg:px-margin-lg">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-space-xl">
            {[
              { id: 'all', label: 'All Visuals' },
              { id: 'machinery', label: 'Cold Forging Machinery' },
              { id: 'forming', label: 'Thread Rolling Line' },
              { id: 'testing', label: 'Metrology & QA Lab' },
              { id: 'storage', label: 'Material Warehousing' },
              { id: 'products', label: 'Production Batches' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-space-md py-2 rounded-lg font-label-md text-label-md uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImg(item)}
                className="group cursor-pointer bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-64 w-full bg-surface-container overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-[11px] font-semibold uppercase rounded bg-primary text-on-primary">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary text-[36px] bg-primary/70 p-2 rounded-full">
                      zoom_in
                    </span>
                  </div>
                </div>
                <div className="p-space-lg flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {item.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-space-md mt-space-md border-t border-outline-variant/30 flex items-center justify-between text-secondary font-label-sm font-semibold">
                    <span>View Inspection Detail</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          onClick={() => setSelectedImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
          >
            <button
              onClick={() => setSelectedImg(null)}
              type="button"
              className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-primary/70 text-on-primary hover:bg-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            <div className="h-96 w-full bg-surface-container">
              <img
                src={selectedImg.image}
                alt={selectedImg.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-space-lg">
              <span className="font-label-sm text-secondary uppercase font-bold tracking-wider">
                {selectedImg.categoryLabel}
              </span>
              <h3 className="font-headline-lg text-primary font-bold mt-1">
                {selectedImg.title}
              </h3>
              <p className="font-body-md text-on-surface-variant mt-2 leading-relaxed">
                {selectedImg.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: CALL TO ACTION */}
      <section className="w-full bg-primary text-on-primary py-space-2xl px-margin lg:px-margin-lg">
        <div className="max-w-[1408px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl text-left">
            <div className="flex items-center gap-space-xs text-secondary-fixed-dim">
              <span className="material-symbols-outlined text-[20px]">verified</span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-bold">
                Direct Works Access
              </span>
            </div>
            <h2 className="font-display-lg text-display-lg font-bold tracking-tight text-on-primary">
              Schedule an On-Site Factory Tour
            </h2>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-xl">
              Inspect our cold headers, wire drawing lines, and testing apparatus in person at our Howrah engineering complex.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto shrink-0">
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center bg-secondary hover:bg-on-secondary-container text-on-secondary font-label-lg text-label-lg px-space-xl py-3.5 rounded-lg shadow-sm transition-colors uppercase tracking-wider font-semibold text-center"
            >
              Contact Works Office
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


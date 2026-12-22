import { useState } from 'react';
import { validateRFQFields } from '../utils/rfqValidation';
import { submitEnquiry, validateDrawingFile } from '../lib/submitEnquiry';
import PageCanonical from '../components/PageCanonical';

export default function ContactPage() {
  const [enquiryType, setEnquiryType] = useState('bulk');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [error, setError] = useState('');
  const [drawingFile, setDrawingFile] = useState(null);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    productCategory: 'screws',
    materialRequirement: 'ss',
    dimensions: '',
    quantity: '',
    technicalNotes: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError =
      validateRFQFields({
        requiredStrings: [
          formData.fullName,
          formData.companyName,
          formData.email,
          formData.phone,
          formData.dimensions,
          formData.quantity,
        ],
        phone: formData.phone,
        quantity: formData.quantity,
      }) || validateDrawingFile(drawingFile);

    if (validationError) {
      setError(validationError);
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(false);
    setSubmitting(true);

    const result = await submitEnquiry(
      {
        source: 'contact-page',
        name: formData.fullName.trim(),
        company: formData.companyName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        enquiryType,
        category: formData.productCategory,
        material: formData.materialRequirement,
        specs: formData.dimensions.trim(),
        quantity: formData.quantity.trim(),
        notes: formData.technicalNotes.trim(),
        honeypot,
      },
      drawingFile
    );

    setSubmitting(false);
    if (result.ok) {
      setRefId(result.refId);
      setSubmitted(true);
    } else {
      setError(result.error);
      setSubmitted(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <PageCanonical path="/contact-us" />
      {/* Top Metallurgical Breadcrumb & Context Header */}
      <section className="w-full bg-surface-container-low py-8 sm:py-space-xl">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
              <span>B2B Technical Sales • Commercial Estimation Desk</span>
            </div>
            <h1 className="font-display-lg text-[28px] leading-[36px] sm:text-[38px] lg:text-display-lg text-primary tracking-tight font-bold">
              Let's Discuss Your Requirements
            </h1>
            <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant leading-relaxed">
              Get in touch with M.M Engineering Works for enquiries about screws, rivets and industrial fastener requirements. Direct procurement interface for tier-1 supply chains, structural engineers, and equipment manufacturers.
            </p>
          </div>
        </div>
      </section>

      {/* Main Section: Two-Column Split */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Column A (Form - Primary Focus: 7 Cols) */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-4 sm:p-space-lg lg:p-space-xl rounded-lg shadow-md">
              <div className="flex items-center justify-between pb-space-md">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                    RFQ Protocol • Form MM-104
                  </span>
                  <h2 className="font-headline-lg text-[22px] leading-[30px] sm:text-headline-lg text-primary font-bold tracking-tight mt-0.5">
                    Procurement &amp; Technical Quotation Request
                  </h2>
                </div>
                <span className="material-symbols-outlined text-primary text-headline-xl opacity-20">
                  precision_manufacturing
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-space-lg mt-space-md" id="rfq-form">
                {/* Full Name & Company Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="fullName">
                      <span>Contact Representative</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="fullName"
                      name="fullName"
                      placeholder="e.g. Anirban Mukherjee"
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="companyName">
                      <span>Corporate / Firm Entity</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="companyName"
                      name="companyName"
                      placeholder="e.g. Eastern Heavy Industries Ltd."
                      required
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="email">
                      <span>Official Email Address</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="email"
                      name="email"
                      placeholder="procurement@easternheavy.com"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="phone">
                      <span>Direct Telephone / Mobile</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="phone"
                      name="phone"
                      placeholder="+91 98310 XXXXX"
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                {/* Enquiry Type (Radio Pills) */}
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-md text-label-md text-on-surface font-medium flex items-center gap-space-xs">
                    <span>Nature of Requirement</span>
                    <span className="text-secondary font-bold">*</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-xs pt-1">
                    {[
                      { id: 'bulk', label: 'Bulk Order' },
                      { id: 'drawing', label: 'Drawing Quote' },
                      { id: 'sample', label: 'Sample Lot' },
                      { id: 'general', label: 'General Query' },
                    ].map((type) => (
                      <label key={type.id} className="cursor-pointer">
                        <input
                          type="radio"
                          name="enquiryType"
                          value={type.id}
                          checked={enquiryType === type.id}
                          onChange={() => setEnquiryType(type.id)}
                          className="sr-only"
                        />
                        <div
                          className={`min-h-[44px] flex items-center justify-center px-space-sm py-2.5 rounded-lg text-center font-label-sm text-label-sm uppercase tracking-wider transition-all ${enquiryType === type.id
                            ? 'bg-primary text-on-primary font-bold shadow-sm'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                            }`}
                        >
                          {type.label}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Product Category & Material Requirement */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="productCategory">
                      <span>Product Line Category</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <select
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="productCategory"
                      name="productCategory"
                      required
                      value={formData.productCategory}
                      onChange={(e) => setFormData({ ...formData, productCategory: e.target.value })}
                    >
                      <option value="screws">Industrial Screws (Machine, Self-Tapping, Socket)</option>
                      <option value="rivets">Industrial Rivets (Solid, Semi-Tubular, Blind)</option>
                      <option value="both">Both Screws &amp; Rivets Combination</option>
                      <option value="special">Special Turned / Custom CNC Fasteners</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="materialRequirement">
                      <span>Metallurgical Grade</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <select
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="materialRequirement"
                      name="materialRequirement"
                      required
                      value={formData.materialRequirement}
                      onChange={(e) => setFormData({ ...formData, materialRequirement: e.target.value })}
                    >
                      <option value="ss">Stainless Steel (SS 304, 316, 202)</option>
                      <option value="ms">Mild Steel / High Tensile (Grades 4.6, 8.8, 10.9)</option>
                      <option value="aluminium">Aluminium Alloy (6061-T6, 5052 Commercial)</option>
                      <option value="copper">Electrolytic Copper (C101 / High Conductivity)</option>
                      <option value="brass">Extruded Brass (CuZn39Pb3, MS-58 Free Cutting)</option>
                    </select>
                  </div>
                </div>

                {/* Dimensions & Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="dimensions">
                      <span>Product Dimensions / Standards</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="dimensions"
                      name="dimensions"
                      placeholder="e.g. M4 x 20mm Pan Head / Shank Ø 4.8mm"
                      required
                      type="text"
                      value={formData.dimensions}
                      onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="quantity">
                      <span>Estimated Volume / Quantity</span>
                      <span className="text-secondary font-bold">*</span>
                    </label>
                    <input
                      className="w-full min-h-[44px] h-11 px-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm"
                      id="quantity"
                      name="quantity"
                      placeholder="e.g. 25,000 units or Monthly Batch"
                      required
                      type="text"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                  </div>
                </div>

                {/* Detailed Message / Technical Notes */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="technicalNotes">
                      Technical Specifications, Plating &amp; Quality Parameters
                    </label>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      DIN/ISO tolerances, coating, hardness
                    </span>
                  </div>
                  <textarea
                    className="w-full p-space-md bg-surface-container-low text-on-surface font-body-md text-[16px] sm:text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors shadow-sm resize-none"
                    id="technicalNotes"
                    name="technicalNotes"
                    placeholder="Specify head profile, thread pitch, surface finish (zinc passivation, black oxide, nickel plate), heat treatment requirements, or tensile strength thresholds..."
                    rows="4"
                    value={formData.technicalNotes}
                    onChange={(e) => setFormData({ ...formData, technicalNotes: e.target.value })}
                  ></textarea>
                </div>

                {/* Optional Drawing Upload */}
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="contactDrawingUpload">
                    Drawing / Sample Photo <span className="text-on-surface-variant font-normal">(Optional: PDF, JPG, PNG, max 5 MB)</span>
                  </label>
                  <input
                    id="contactDrawingUpload"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => setDrawingFile(e.target.files?.[0] || null)}
                    className="w-full text-body-sm text-on-surface-variant file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-surface-container file:text-primary file:font-semibold hover:file:bg-surface-container-high"
                  />
                </div>

                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                />

                {/* Submit Action & Privacy Clause */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-xs">
                  <button
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-space-xs bg-primary hover:bg-primary-container disabled:opacity-60 disabled:cursor-not-allowed text-on-primary font-label-lg text-label-lg px-space-xl py-3 rounded-lg uppercase tracking-wider font-bold transition-colors shadow-md group cursor-pointer"
                    type="submit"
                    disabled={submitting}
                  >
                    <span>{submitting ? 'Sending...' : 'Submit Technical RFQ'}</span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                  <div className="flex items-center gap-space-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px] text-secondary">encrypted</span>
                    <span className="font-body-sm text-body-sm leading-tight">
                      Drawings and proprietary CAD files are protected under reciprocal non-disclosure.
                    </span>
                  </div>
                </div>

                {/* Validation Error State */}
                {error && (
                  <div className="p-space-md bg-error-container text-on-error-container rounded-lg text-body-sm font-medium">
                    {error}
                  </div>
                )}

                {/* Submission Feedback State */}
                {submitted && (
                  <div className="p-space-md bg-primary-fixed text-on-primary-fixed rounded-lg flex items-start gap-space-md mt-space-sm animate-fade-in">
                    <span className="material-symbols-outlined text-[24px] text-primary">task_alt</span>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm font-bold text-primary">
                        Inquiry Queued for Engineering Estimation
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {refId ? (
                          <>
                            Reference ID: <strong className="font-mono text-primary">{refId}</strong>.{' '}
                          </>
                        ) : null}
                        Acknowledgement receipt generated. Our Kolkata Works technical desk will review tolerances and dispatch formal RFQ documentation within 24 operational hours.
                      </span>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Column B (Contact Details & Plant Hub: 5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-gutter">
              {/* Facility Information Card */}
              <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm">
                <div className="flex items-center gap-space-xs text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold pb-space-sm">
                  <span className="material-symbols-outlined text-[18px]">factory</span>
                  <span>Manufacturing Factory</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
                  M.M Engineering Works
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Precision Cold-Forging Plant • Registered Manufacturer since 1990
                </p>

                <div className="flex flex-col gap-space-md mt-space-lg">
                  {/* Physical Plant */}
                  <div className="flex items-start gap-space-md bg-surface-container-low p-space-md rounded-lg">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[20px]">location_on</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-bold text-primary uppercase">
                        Manufacturing Campus &amp; Stores
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface leading-snug mt-0.5">
                        82/1, Raja Ram Mohan Roy Road,<br />
                        (Beside 228A, Gitanjali Apartment),<br />
                        Kolkata - 700008,<br />
                        West Bengal, India
                      </p>
                    </div>
                  </div>

                  {/* Direct Phones */}
                  <div className="flex items-start gap-space-md bg-surface-container-low p-space-md rounded-lg">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[20px]">call</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-bold text-primary uppercase">
                        Telephone &amp; Desk Exchange
                      </span>
                      <div className="flex flex-col font-body-sm text-body-sm text-on-surface mt-0.5">
                        <span><strong>WhatsApp:</strong> 9674661021</span>
                        <span><strong>Telephone:</strong> 9433293756</span>
                      </div>

                    </div>
                  </div>

                  {/* Emails */}
                  <div className="flex items-start gap-space-md bg-surface-container-low p-space-md rounded-lg">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-bold text-primary uppercase">
                        Electronic Correspondence
                      </span>
                      <div className="flex flex-col font-body-sm text-body-sm text-on-surface mt-0.5">
                        <a className="inline-flex items-center min-h-[44px] sm:min-h-0 break-all hover:text-secondary transition-colors underline decoration-outline-variant" href="https://mail.google.com/mail/?view=cm&fs=1&to=mmeworks10@gmail.com" target='_blank' rel="noopener">
                          mmeworks10@gmail.com
                        </a>
                      </div>

                    </div>
                  </div>

                  {/* Factory Hours */}
                  <div className="flex items-start gap-space-md bg-surface-container-low p-space-md rounded-lg">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[20px]">schedule</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-bold text-primary uppercase">
                        Operating &amp; Shift Schedule
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface mt-0.5">
                        Monday – Saturday: <strong>09:00 A.M. – 06:30 P.M.</strong>
                      </span>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Commitment to Business Enquiries */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface-container-lowest">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto pb-6 lg:pb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              Client Trust Framework
            </span>
            <h2 className="font-headline-xl text-[24px] leading-[32px] sm:text-[30px] lg:text-headline-xl text-primary font-bold tracking-tight mt-1">
              Our Commercial Commitment
            </h2>
            <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant mt-space-xs">
              Engineered fasteners require precise metallurgical accountability. Every B2B engagement is anchored by three institutional operating commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Commitment 1 */}
            <div className="bg-surface-container-low p-space-lg rounded-lg flex flex-col justify-between">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-display-lg text-primary/10 font-black">01</span>
                  <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[26px]">timer</span>
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    Prompt Technical Review
                  </h3>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                    Replies within 24 business hours
                  </span>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                    Your engineering drawings and specifications are analyzed directly by toolmakers and metallurgical staff, delivering actionable tooling costs, feasibility confirmations, and price matrices without administrative friction.
                  </p>
                </div>
              </div>
              <div className="pt-space-md mt-space-md flex items-center gap-space-xs text-primary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                <span>Direct engineer consultation included</span>
              </div>
            </div>

            {/* Commitment 2 */}
            <div className="bg-surface-container-low p-space-lg rounded-lg flex flex-col justify-between">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-display-lg text-primary/10 font-black">02</span>
                  <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[26px]">biotech</span>
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    Sample Verification
                  </h3>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                    Prior to bulk dispatch
                  </span>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                    Prior to executing mass batch production, we formulate initial pilot samples. You receive complete Mill Test Certificates (MTC), dimensional shadow-graph readings, and optical sorting inspection reports for validation.
                  </p>
                </div>
              </div>
              <div className="pt-space-md mt-space-md flex items-center gap-space-xs text-primary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                <span>EN 10204 3.1 chemical &amp; physical certification</span>
              </div>
            </div>

            {/* Commitment 3 */}
            <div className="bg-surface-container-low p-space-lg rounded-lg flex flex-col justify-between">
              <div className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <span className="font-display-lg text-display-lg text-primary/10 font-black">03</span>
                  <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[26px]">receipt_long</span>
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    Clear Commercial Invoicing
                  </h3>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">
                    Transparent GST B2B documentation
                  </span>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
                    Full adherence to Indian tax compliances, transparent e-Way bills, valid HSN categorization (7318 / 7415 / 7616), clean freight calculations, and export documentation conforming to international Incoterms.
                  </p>
                </div>
              </div>
              <div className="pt-space-md mt-space-md flex items-center gap-space-xs text-primary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
                <span>100% Tax Credit eligible input invoices</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { validateRFQFields } from '../utils/rfqValidation';
import { submitEnquiry, validateDrawingFile } from '../lib/submitEnquiry';

function getInitialFormData(initialProduct, initialCategory, initialMaterial) {
  return {
    name: '',
    company: '',
    email: '',
    phone: '',
    category: initialCategory || 'screws',
    material: initialMaterial || 'Stainless Steel',
    specs: initialProduct ? `Inquiry for: ${initialProduct}` : '',
    quantity: '',
    notes: '',
  };
}

export default function RFQModal({ isOpen, onClose, initialProduct = '', initialCategory = '', initialMaterial = '' }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [error, setError] = useState('');
  const [drawingFile, setDrawingFile] = useState(null);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState(() =>
    getInitialFormData(initialProduct, initialCategory, initialMaterial)
  );

  useEffect(() => {
    if (isOpen) {
      setFormData(getInitialFormData(initialProduct, initialCategory, initialMaterial));
      setSubmitted(false);
      setSubmitting(false);
      setRefId('');
      setError('');
      setDrawingFile(null);
      setHoneypot('');
    }
  }, [isOpen, initialProduct, initialCategory, initialMaterial]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError =
      validateRFQFields({
        requiredStrings: [formData.name, formData.company, formData.email, formData.phone, formData.quantity],
        phone: formData.phone,
        quantity: formData.quantity,
      }) || validateDrawingFile(drawingFile);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setSubmitting(true);

    const result = await submitEnquiry(
      {
        source: 'rfq-modal',
        name: formData.name.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        category: formData.category,
        material: formData.material,
        specs: formData.specs.trim(),
        quantity: formData.quantity.trim(),
        notes: formData.notes.trim(),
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
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSubmitting(false);
    setRefId('');
    setError('');
    setDrawingFile(null);
    setHoneypot('');
    setFormData(getInitialFormData(initialProduct, initialCategory, initialMaterial));
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-primary/80 backdrop-blur-sm overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-modal-title"
    >
      <div className="bg-surface-container-lowest rounded-xl max-w-2xl w-full p-4 sm:p-space-lg lg:p-space-xl shadow-2xl relative my-2 sm:my-8 max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <button
          onClick={resetAndClose}
          type="button"
          className="sticky sm:absolute top-2 sm:top-4 right-2 sm:right-4 float-right sm:float-none z-10 min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-on-surface-variant hover:text-primary p-1 rounded-full hover:bg-surface-container transition-colors bg-surface-container-lowest/90"
          aria-label="Close Modal"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div className="flex items-center gap-space-xs text-secondary font-label-sm text-label-sm uppercase tracking-widest font-bold mb-1 pr-10">
          <span className="material-symbols-outlined text-[18px]">precision_manufacturing</span>
          <span>Instant Industrial RFQ Request</span>
        </div>
        <h3 id="rfq-modal-title" className="font-headline-lg text-[22px] leading-[30px] sm:text-headline-lg text-primary font-bold pr-10">
          Request Quotation &amp; Technical Feasibility
        </h3>
        <p className="font-body-sm text-[16px] sm:text-body-sm text-on-surface-variant mt-1 mb-space-md">
          Direct inquiry to Kolkata Works engineering desk. Technical estimations generated within 24 business hours.
        </p>

        {submitted ? (
          <div className="p-space-lg bg-primary-fixed text-on-primary-fixed rounded-lg flex flex-col gap-space-sm animate-fade-in">
            <div className="flex items-center gap-space-xs text-primary font-bold font-headline-sm">
              <span className="material-symbols-outlined text-[26px]">task_alt</span>
              <span>Inquiry Registered Successfully</span>
            </div>
            <p className="font-body-sm text-body-sm">
              Thank you, <strong className="font-semibold">{formData.name}</strong>. Your requirement has been logged with Reference ID:{' '}
              <span className="font-mono font-bold text-primary">{refId}</span>.
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              An engineering estimator will review your tolerances and provide a formal price schedule to <strong className="font-semibold">{formData.email}</strong>.
            </p>
            <div className="pt-space-sm">
              <button
                type="button"
                onClick={resetAndClose}
                className="min-h-[44px] bg-primary text-on-primary px-space-lg py-2 rounded-lg font-label-md text-label-md uppercase font-bold hover:bg-primary-container transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-space-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Full Name <span className="text-secondary">*</span>
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Rajesh Mukherjee"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Company / Organization <span className="text-secondary">*</span>
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Eastern Heavy Infra Ltd."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Official Email <span className="text-secondary">*</span>
                </label>
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Phone Number <span className="text-secondary">*</span>
                </label>
                <input
                  required
                  type="tel"
                  placeholder="+91 98300 XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Product Category <span className="text-secondary">*</span>
                </label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="screws">Industrial Screws (Machine, Socket, Sheet)</option>
                  <option value="rivets">Industrial Rivets (Solid, Semi-Tubular)</option>
                  <option value="both">Both Screws &amp; Rivets</option>
                  <option value="custom">Bespoke Precision Turned Components</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Material Alloy <span className="text-secondary">*</span>
                </label>
                <select
                  required
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Stainless Steel">Stainless Steel (SS 304 / SS 316 / SS 410)</option>
                  <option value="Mild Steel">Mild Steel (C1018 / Grade 8.8 / 10.9)</option>
                  <option value="Aluminium">Aluminium (AA 6061 / AA 5052)</option>
                  <option value="Copper">Pure Copper (Cu-ETP 99.9%)</option>
                  <option value="Brass">Brass (MS-58 / Free Cutting)</option>
                  <option value="Other">Other / Custom Alloy</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Size / Thread / Standards
                </label>
                <input
                  type="text"
                  placeholder="e.g. M6 x 25mm Pan Head Phillips"
                  value={formData.specs}
                  onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-label-md text-on-surface font-semibold">
                  Estimated Quantity <span className="text-secondary">*</span>
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. 25,000 pcs (Min. 5,000)"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full min-h-[44px] px-3 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-md text-label-md text-on-surface font-semibold">
                Technical Notes / Tolerances
              </label>
              <textarea
                rows="3"
                placeholder="Mention plating specs, DIN standards, hardness requirements or CAD drawing availability..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-2.5 rounded bg-surface-container-low text-on-surface text-[16px] sm:text-body-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              ></textarea>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="modalDrawingUpload" className="font-label-md text-label-md text-on-surface font-semibold">
                Drawing / Sample Photo <span className="text-on-surface-variant font-normal">(Optional: PDF, JPG, PNG, max 5 MB)</span>
              </label>
              <input
                id="modalDrawingUpload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setDrawingFile(e.target.files?.[0] || null)}
                className="w-full text-body-sm text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-surface-container file:text-primary file:font-semibold hover:file:bg-surface-container-high"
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

            {error && (
              <div className="p-3 bg-error-container text-on-error-container rounded text-body-sm font-medium">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <span className="font-body-sm text-[12px] text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">encrypted</span>
                Drawings protected under NDA
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-space-xs bg-primary hover:bg-primary-container disabled:opacity-60 disabled:cursor-not-allowed text-on-primary px-space-lg py-2.5 rounded font-label-md text-label-md uppercase tracking-wider font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <span>{submitting ? 'Sending...' : 'Submit RFQ'}</span>
                <span className="material-symbols-outlined text-[16px]">send</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}


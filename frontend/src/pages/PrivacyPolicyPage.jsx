import { Link } from 'react-router-dom';
import PageCanonical from '../components/PageCanonical';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col w-full">
      <PageCanonical path="/privacy-policy" />
      {/* Header */}
      <section className="w-full bg-surface-container-low py-8 sm:py-space-xl">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
              <span>Legal &amp; Data Protection</span>
            </div>
            <h1 className="font-display-lg text-[28px] leading-[36px] sm:text-[36px] lg:text-display-lg text-primary tracking-tight font-bold">
              Privacy Policy
            </h1>
            <p className="font-body-lg text-[16px] leading-[26px] sm:text-body-lg text-on-surface-variant leading-relaxed">
              Last updated: December 19, 2026. This policy explains how M.M Engineering Works collects, uses, and protects information submitted through our website.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="w-full py-10 sm:py-space-xl lg:py-space-2xl bg-surface">
        <div className="max-w-[1408px] mx-auto px-4 sm:px-margin lg:px-margin-lg">
          <div className="max-w-4xl bg-surface-container-lowest p-5 sm:p-space-xl rounded-xl shadow-sm space-y-space-lg">
            <div className="space-y-space-xs">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                1. Information We Collect
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                When you submit a Request for Quotation (RFQ) or contact enquiry through our website, we collect only the business contact and technical details you enter, including:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 font-body-md text-[16px] sm:text-body-md text-on-surface-variant">
                <li>Your name, company or organization name, email address, and phone number.</li>
                <li>Product specifications such as fastener category, material grade, dimensions, estimated quantity, and technical notes.</li>
                <li>Optional engineering drawings or sample photographs (PDF, JPG, or PNG, up to 5 MB) that you choose to upload.</li>
              </ul>
            </div>

            <div className="space-y-space-xs">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                2. How We Use Your Information
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                We use the information you provide strictly for B2B engineering evaluation, quotation preparation, sample verification, and responding to your manufacturing enquiries. We do not sell, rent, or trade your contact details or technical specifications to third parties.
              </p>
            </div>

            <div className="space-y-space-xs">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                3. Storage &amp; Drawing Confidentiality
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                Enquiry records are logged securely in our internal Google Workspace (Google Sheets and email notifications to{' '}
                <a href="mailto:mmeworks10@gmail.com" className="text-primary underline hover:text-secondary">
                  mmeworks10@gmail.com
                </a>
                ). Any engineering drawings or sample photos you upload are stored in a private Google Drive folder restricted solely to M.M Engineering Works personnel for quotation and production assessment.
              </p>
            </div>

            <div className="space-y-space-xs">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                4. Website Analytics &amp; Cookies
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                We use Google Analytics to understand aggregate website traffic (such as page visits and device types) so we can improve the site. Google Analytics uses cookies to measure usage and does not receive the personal or technical contents of your RFQ submissions.
              </p>
            </div>

            <div className="space-y-space-xs">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                5. Data Retention &amp; Your Rights
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                We retain enquiry records and uploaded drawings only as long as needed to handle your quotation, ongoing business relationship, or applicable legal and tax recordkeeping. You may request access to, correction of, or deletion of your submitted information at any time.
              </p>
            </div>

            <div className="space-y-space-xs pt-space-sm border-t border-outline-variant/30">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                6. Contact Us About Privacy
              </h2>
              <p className="font-body-md text-[16px] sm:text-body-md text-on-surface-variant leading-relaxed">
                For any questions or requests regarding this Privacy Policy or your submitted data, please contact:
              </p>
              <div className="bg-surface-container-low p-space-md rounded-lg font-body-sm text-[16px] sm:text-body-sm text-on-surface space-y-1">
                <p className="font-bold text-primary">M.M Engineering Works</p>
                <p>82/1, Raja Ram Mohan Roy Road, (Beside 228A, Gitanjali Apartment), Kolkata - 700008, West Bengal, India</p>
                <p>
                  Email:{' '}
                  <a href="mailto:mmeworks10@gmail.com" className="text-primary underline hover:text-secondary">
                    mmeworks10@gmail.com
                  </a>
                </p>
                <p>Phone: 9433293756 / 9674661021</p>
              </div>
              <div className="pt-space-sm">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center min-h-[44px] text-secondary hover:text-on-secondary-container font-label-md text-label-md font-semibold uppercase tracking-wider"
                >
                  ← Back to Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

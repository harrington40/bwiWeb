import { Helmet } from 'react-helmet-async';
import { siteConfig } from '../data/siteData';
import './PrivacyPolicyPage.css';

function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | {siteConfig.businessName}</title>
        <meta name="description" content={`Privacy policy for ${siteConfig.businessName}. Learn how we collect, use, and protect your personal information.`} />
      </Helmet>

      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>How we collect, use, and protect your information.</p>
        </div>
      </section>

      <section className="section">
        <div className="container privacy-content">
          <p><strong>Last Updated:</strong> July 2026</p>

          <h2>1. Information We Collect</h2>
          <p>
            {siteConfig.businessName} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) may collect
            the following types of information when you use our website or contact us:
          </p>
          <ul>
            <li><strong>Personal Information:</strong> Name, phone number, email address, and other details you provide through our contact forms.</li>
            <li><strong>Health-Related Information:</strong> General information about the type of care you are seeking, which helps us understand your needs.</li>
            <li><strong>Usage Data:</strong> Anonymous data about how you interact with our website, collected through standard web analytics.</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide information about our services.</li>
            <li>Schedule consultations and develop personalized care plans.</li>
            <li>Communicate with you about your care needs.</li>
            <li>Improve our website and services.</li>
            <li>Comply with legal obligations.</li>
          </ul>
          <p>We do <strong>not</strong> sell, rent, or share your personal information with third parties for marketing purposes.</p>

          <h2>3. How We Protect Your Information</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information
            against unauthorized access, alteration, disclosure, or destruction. However, no method of
            transmission over the internet is 100% secure.
          </p>

          <h2>4. HIPAA Considerations</h2>
          <p>
            As a private home healthcare provider, we are committed to maintaining the confidentiality of
            your health information in accordance with applicable privacy laws, including HIPAA where applicable.
            We only collect health-related information that is necessary to provide our services.
          </p>

          <h2>5. Cookies</h2>
          <p>
            Our website may use essential cookies to function properly. We do not use tracking cookies or
            third-party advertising cookies. You can control cookie settings through your browser.
          </p>

          <h2>6. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the privacy
            practices of those sites and encourage you to review their privacy policies.
          </p>

          <h2>7. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Request access to the personal information we hold about you.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of your information, subject to legal obligations.</li>
            <li>Opt out of communications at any time.</li>
          </ul>

          <h2>8. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
          </p>
          <p>
            <strong>{siteConfig.businessName}</strong><br />
            Phone: {siteConfig.phone}<br />
            Email: {siteConfig.email}<br />
            {siteConfig.location}
          </p>

          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with
            an updated effective date. We encourage you to review this policy periodically.
          </p>
        </div>
      </section>
    </>
  );
}

export default PrivacyPolicyPage;

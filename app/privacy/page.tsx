import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/shared';

export const metadata = pageMetadata('/privacy', 'Privacy Policy', 'How Veda Group handles website enquiries, correspondence and technical information.');

export default function Privacy() {
  return <>
    <PageHero label="Privacy" title="Privacy policy" description="How we use your information when you visit our website or get in touch."/>
    <section className="section"><div className="container legal">
      <p><strong>Last updated: 30 December 2026</strong></p>
      <h2>About this policy</h2>
      <p>This policy covers the Veda Group website and enquiries about our business development services, partnerships and career interests. Veda Group is the business responsible for deciding how information submitted through this website is used. For a privacy question or request, use our <Link href="/contact">contact form</Link> and mark your message “Privacy request”. Include only the information needed to explain your request.</p>
      <h2>Information you provide</h2>
      <p>Our enquiry form asks for your name, business email address, phone number and a message. Your organisation, market of interest and service preference are optional. We also receive information you choose to include in subsequent correspondence. Please avoid sensitive personal information, confidential documents and unnecessary information about other people.</p>
      <p>Providing information is voluntary, but the form cannot be submitted without its required fields. These help us understand and respond to your enquiry. An enquiry does not create a service agreement.</p>
      <h2>Technical and security information</h2>
      <p>The hosting infrastructure may process your IP address, request time, requested page, browser information and technical errors to deliver and protect the website. The enquiry endpoint uses a hashed network identifier and an attempt counter to limit repeated submissions. Those rate-limit records expire after ten minutes and do not contain your enquiry message.</p>
      <h2>Why we use information</h2>
      <ul>
        <li><strong>Responding to enquiries:</strong> to understand your requirements, discuss suitability and arrange relevant follow-up. Where you ask about entering a contract personally, we may process information to take steps at your request before a contract. For enquiries on behalf of an organisation, we rely on our legitimate interest in responding to relevant business correspondence.</li>
        <li><strong>Business relationships:</strong> to coordinate agreed work and maintain necessary correspondence, relying on contractual necessity where you are the contracting individual, or our legitimate interests in managing business relationships where you represent an organisation.</li>
        <li><strong>Security:</strong> to prevent misuse and diagnose errors, relying on our legitimate interest in protecting the website and its visitors.</li>
        <li><strong>Legal requirements:</strong> where needed to meet an applicable legal obligation or establish, exercise or defend legal claims.</li>
      </ul>
      <p>The form’s privacy acknowledgement confirms that you have read this information. It is not consent to marketing. The website does not offer a marketing subscription or automatically enrol enquirers in a mailing list.</p>
      <h2>Who receives information</h2>
      <p>Relevant Veda Group personnel may access correspondence to deal with your request. When email delivery is enabled, the form sends your enquiry to our configured business inbox through Resend and may send an acknowledgement to your email address. Email and hosting providers process information needed to operate these services. Production enquiry protection uses an Upstash-compatible Redis service for the temporary rate-limit records described above.</p>
      <p>We do not sell enquiry information. Where an enquiry requires an introduction to an external professional or commercial partner, we will discuss the introduction and information to be shared with you. Information may also be disclosed where required by law or necessary to protect legal rights.</p>
      <h2>International processing</h2>
      <p>Providers or recipients involved in an enquiry may operate outside the United Kingdom. Your interest in an overseas market does not itself authorise sharing your details across all markets we serve. Where UK data protection law requires safeguards for an overseas transfer, appropriate transfer arrangements must apply. Contact us to ask where your information is processed and about the safeguards relevant to your enquiry.</p>
      <h2>How long information is kept</h2>
      <p>Enquiry correspondence is kept for as long as needed to respond, complete relevant follow-up and maintain a necessary record of the discussion. The appropriate period depends on whether an enquiry develops into an engagement, any continuing relationship and applicable legal or claims requirements. Information that is no longer needed should be deleted or anonymised. You can ask about the retention period applicable to your correspondence.</p>
      <p>The application does not maintain an enquiry database. In email mode, copies may remain in business mailboxes and the email provider’s systems under their applicable retention arrangements. The ten-minute rate-limit expiry is separate from email retention.</p>
      <h2>Your rights and choices</h2>
      <p>Depending on the circumstances and applicable law, you can request access to your personal information, correction, erasure, restriction of processing or a portable copy where the right to portability applies. Where processing relies on consent, you can withdraw it without affecting processing that already took place.</p>
      <p><strong>You have the right to object to processing based on legitimate interests, taking account of your particular situation.</strong> You may also object at any time to the use of your information for direct marketing.</p>
      <p>Use our <Link href="/contact">contact form</Link> with “Privacy request” in your message. We may need proportionate information to verify your identity. We will respond within the period required by applicable law, normally one calendar month for UK data protection rights requests, subject to permitted extensions.</p>
      <p>You can raise a concern with us and may complain to the UK Information Commissioner’s Office through <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">ico.org.uk/make-a-complaint</a>, or to another competent supervisory authority where applicable.</p>
      <h2>Cookies and automated decisions</h2>
      <p>The application does not include analytics or advertising scripts and does not set optional tracking or preference cookies. Fonts, photographs and background video are served locally. See our <Link href="/cookies">cookie notice</Link>. The enquiry rate limiter may temporarily reject excessive attempts. We do not use enquiries for profiling or automated decisions that produce legal or similarly significant effects.</p>
      <h2>Local previews and updates</h2>
      <p>Where a development preview explicitly labels the form as a local test, submitted details are validated and discarded without sending email or saving an enquiry record. Use sample details in that mode. Production email delivery behaves as described above.</p>
      <p>We may update this policy when our website or information-handling arrangements change. The date above identifies the latest revision. A separate notice may apply where an engagement requires additional information.</p>
    </div></section>
  </>;
}

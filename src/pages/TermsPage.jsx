import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Globe, Mail, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import SpotlightCard from '../components/SpotlightCard';
import { CONTACT } from '../data/siteData';

const TERMS_SECTIONS = [
  { id: 'acceptance', num: '01', title: 'Acceptance of Terms' },
  { id: 'accounts', num: '02', title: 'User Accounts & Responsibilities' },
  { id: 'billing', num: '03', title: 'Subscription & Payments' },
  { id: 'ip', num: '04', title: 'Intellectual Property' },
  { id: 'termination', num: '05', title: 'Termination of Service' },
  { id: 'contact', num: '06', title: 'Contact Us' },
];

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <SeoHead
        title="Terms of Service | Sivon Technologies"
        description="Read the Terms of Service governing your use of Sivon Technologies websites, software systems, and subscription platforms."
        path="/terms"
      />
      <div className="legal-shell">
        <Link to="/" className="legal-back">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <header className="legal-hero">
          <div className="pill-badge">
            <FileText size={14} />
            <span>Legal Agreement</span>
          </div>
          <h1 className="section-title">
            Terms of <span className="serif-italic">Service</span>
          </h1>
          <p className="legal-intro">
            Welcome to Sivon Technologies. By using our website and products, you agree to
            the following terms. These rules ensure a fair, secure, and efficient
            experience for all our users.
          </p>
          <div className="legal-meta-row">
            <span className="legal-meta-pill">Last Updated: January 2026</span>
            <span className="legal-meta-pill">Applies to Sivon Technologies</span>
          </div>
        </header>

        <div className="legal-layout">
          <aside className="legal-sidebar" aria-label="Terms of service table of contents">
            <SpotlightCard className="legal-toc-card">
              <div className="legal-toc-title">On This Page</div>
              <nav className="legal-toc-nav">
                {TERMS_SECTIONS.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="legal-toc-link">
                    <span className="legal-toc-num">{s.num}</span>
                    <span>{s.title}</span>
                  </a>
                ))}
              </nav>
              <div className="legal-toc-help">
                <div className="legal-toc-help-label">Need Clarification?</div>
                <a href={`mailto:${CONTACT.email}`} className="legal-toc-mail">
                  <Mail size={14} />
                  <span>{CONTACT.email}</span>
                </a>
              </div>
            </SpotlightCard>
          </aside>

          <div className="legal-content">
            <SpotlightCard className="legal-section-card">
              <section id="acceptance" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">01</span>
                  <h2>Acceptance of Terms</h2>
                </div>
                <p>
                  By accessing or using Sivon&apos;s services, you agree to be bound by
                  these Terms of Service and all applicable laws. If you are using our
                  services on behalf of an organization (such as a school), you agree to
                  these terms for that organization.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="accounts" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">02</span>
                  <h2>User Accounts &amp; Responsibilities</h2>
                </div>
                <p>
                  To access certain features, you must create an account. You are
                  responsible for:
                </p>
                <ul>
                  <li>Maintaining the confidentiality of your login credentials.</li>
                  <li>All activities that occur under your account.</li>
                  <li>Providing accurate and current information at all times.</li>
                </ul>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="billing" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">03</span>
                  <h2>Subscription &amp; Payments</h2>
                </div>
                <p>Certain services, such as Acadix, require a subscription.</p>
                <ul>
                  <li>
                    <strong>Billing:</strong> Fees are billed in advance on a recurring
                    basis.
                  </li>
                  <li>
                    <strong>Cancellations:</strong> You may cancel your service according
                    to your specific contract terms.
                  </li>
                  <li>
                    <strong>Refunds:</strong> Refund policies are handled on a case-by-case
                    basis unless otherwise stated in your service agreement.
                  </li>
                </ul>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="ip" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">04</span>
                  <h2>Intellectual Property</h2>
                </div>
                <p>
                  All content, features, and functionality—including logos, code, and
                  design—are the exclusive property of Sivon Technologies and its founder.
                  You may not use the Sivon or Acadix brand name without our express
                  written permission.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="termination" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">05</span>
                  <h2>Termination of Service</h2>
                </div>
                <p>
                  We reserve the right to suspend or terminate your access to our services
                  if you violate these terms or engage in activity that harms the Sivon
                  ecosystem or other users.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="contact" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">06</span>
                  <h2>Contact Us</h2>
                </div>
                <p>
                  If you have questions regarding these Terms of Service, please reach out
                  to us:
                </p>
                <div className="legal-contact-pills">
                  <a href={`mailto:${CONTACT.email}`} className="cta-contact-link">
                    <Mail size={15} color="#a6daff" />
                    <span>{CONTACT.email}</span>
                  </a>
                  <a href={CONTACT.phoneHref} className="cta-contact-link">
                    <Phone size={15} color="#a6daff" />
                    <span>{CONTACT.phone}</span>
                  </a>
                  <a
                    href="https://www.sivontechnologies.com"
                    target="_blank"
                    rel="noreferrer"
                    className="cta-contact-link"
                  >
                    <Globe size={15} color="#a6daff" />
                    <span>www.sivontechnologies.com</span>
                  </a>
                </div>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-commitment-card">
              <div className="legal-commitment-author">
                Tanmay Chaudhary - Founder &amp; CEO
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </main>
  );
}

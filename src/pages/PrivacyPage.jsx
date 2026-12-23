import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Mail, Phone, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import SpotlightCard from '../components/SpotlightCard';
import { CONTACT } from '../data/siteData';

const PRIVACY_SECTIONS = [
  { id: 'collect', num: '01', title: 'Information We Collect' },
  { id: 'use', num: '02', title: 'How We Use Your Information' },
  { id: 'sharing', num: '03', title: 'Sharing Your Information' },
  { id: 'cookies', num: '04', title: 'Cookies and Similar Technologies' },
  { id: 'choices', num: '05', title: 'Your Choices' },
  { id: 'security', num: '06', title: 'Security' },
  { id: 'children', num: '07', title: "Children's Privacy" },
  { id: 'changes', num: '08', title: 'Changes to This Privacy Policy' },
  { id: 'contact', num: '09', title: 'Contact Us' },
];

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <SeoHead
        title="Privacy Policy | Sivon Technologies"
        description="Learn how Sivon Technologies collects, uses, encrypts (AES-256), and protects your personal and institutional data across our software ecosystem."
        path="/privacy"
      />
      <div className="legal-shell">
        <Link to="/" className="legal-back">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <header className="legal-hero">
          <div className="pill-badge">
            <ShieldCheck size={14} />
            <span>Trust &amp; Privacy</span>
          </div>
          <h1 className="section-title">
            Privacy <span className="serif-italic">Policy</span>
          </h1>
          <p className="legal-intro">
            Welcome to Sivon Technologies (&ldquo;we&rdquo; or &ldquo;us&rdquo;). This
            Privacy Policy explains how we collect, use, disclose, and safeguard your
            personal information when you use our website and related services.
          </p>
          <div className="legal-meta-row">
            <span className="legal-meta-pill">Last Updated: January 2026</span>
            <span className="legal-meta-pill">
              <Lock size={12} /> AES-256 Encrypted
            </span>
            <span className="legal-meta-pill">30-Day Deletion SLA</span>
          </div>
        </header>

        <div className="legal-layout">
          <aside className="legal-sidebar" aria-label="Privacy policy table of contents">
            <SpotlightCard className="legal-toc-card">
              <div className="legal-toc-title">On This Page</div>
              <nav className="legal-toc-nav">
                {PRIVACY_SECTIONS.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="legal-toc-link">
                    <span className="legal-toc-num">{s.num}</span>
                    <span>{s.title}</span>
                  </a>
                ))}
              </nav>
              <div className="legal-toc-help">
                <div className="legal-toc-help-label">Privacy Questions?</div>
                <a href={`mailto:${CONTACT.email}`} className="legal-toc-mail">
                  <Mail size={14} />
                  <span>{CONTACT.email}</span>
                </a>
              </div>
            </SpotlightCard>
          </aside>

          <div className="legal-content">
            <SpotlightCard className="legal-section-card">
              <section id="collect" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">01</span>
                  <h2>Information We Collect</h2>
                </div>
                <p>
                  We collect information that allows us to provide a seamless experience,
                  including:
                </p>
                <ul>
                  <li>
                    <strong>Account Data:</strong> Names, email addresses, and contact
                    details provided during registration.
                  </li>
                  <li>
                    <strong>Institutional Data:</strong> Information managed by your
                    organization, such as student records or administrative data within our
                    software.
                  </li>
                  <li>
                    <strong>Usage Data:</strong> Technical details like IP addresses and
                    interaction logs used to optimize software performance.
                  </li>
                </ul>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="use" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">02</span>
                  <h2>How We Use Your Information</h2>
                </div>
                <p>Your data is used strictly to power the Sivon ecosystem:</p>
                <ul>
                  <li>To operate and maintain our software services.</li>
                  <li>To provide customer support and process transactions.</li>
                  <li>
                    To analyze usage trends so we can continue to simplify your workflows.
                  </li>
                </ul>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="sharing" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">03</span>
                  <h2>Sharing Your Information</h2>
                </div>
                <p>We value your trust and do not sell your data. We only share information:</p>
                <ul>
                  <li>
                    With trusted service providers who help us host and secure our
                    platforms.
                  </li>
                  <li>
                    When required by law to protect the rights and safety of our users.
                  </li>
                  <li>With your explicit consent or at your organization&apos;s direction.</li>
                </ul>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="cookies" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">04</span>
                  <h2>Cookies and Similar Technologies</h2>
                </div>
                <p>
                  We use cookies to enhance your navigation and remember your preferences.
                  These small files help us ensure that your &ldquo;all-in-one&rdquo;
                  experience is fast, secure, and tailored to your needs. You can manage
                  cookie settings through your browser.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="choices" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">05</span>
                  <h2>Your Choices</h2>
                </div>
                <p>You have control over your information. You may:</p>
                <ul>
                  <li>Update or correct your account details at any time.</li>
                  <li>Opt-out of non-essential communications.</li>
                  <li>
                    Request the deletion of your personal data, subject to legal and
                    contractual requirements.
                  </li>
                </ul>
                <p style={{ marginTop: 12 }}>
                  Users can request account and data deletion through the &lsquo;Delete
                  Account&rsquo; option in the app settings or by contacting us at{' '}
                  <a href={`mailto:${CONTACT.email}`} className="legal-inline-link">
                    {CONTACT.email}
                  </a>
                  . We will process data deletion requests within 30 days.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="security" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">06</span>
                  <h2>Security</h2>
                </div>
                <p>
                  Security is built into our code. We use industry-standard encryption
                  (AES-256) and robust access controls to ensure your data remains
                  protected within our secure digital umbrella.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="children" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">07</span>
                  <h2>Children&apos;s Privacy</h2>
                </div>
                <p>
                  For our educational tools like Acadix, we do not knowingly collect data
                  from children under 13 without the verified consent of a school or
                  parent/guardian. We strictly follow educational privacy regulations to
                  protect student users.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="changes" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">08</span>
                  <h2>Changes to This Privacy Policy</h2>
                </div>
                <p>
                  As Sivon grows, we may update this policy to reflect new features or
                  legal requirements. We will notify you of any significant changes by
                  posting the new policy on our website with an updated &ldquo;Last
                  Updated&rdquo; date.
                </p>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-section-card">
              <section id="contact" className="legal-block">
                <div className="legal-block-head">
                  <span className="legal-num-badge">09</span>
                  <h2>Contact Us</h2>
                </div>
                <p>
                  If you have any questions regarding your privacy, please contact our
                  team:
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
                </div>
              </section>
            </SpotlightCard>

            <SpotlightCard className="legal-commitment-card">
              <div className="pill-badge" style={{ marginBottom: 14 }}>
                <ShieldCheck size={14} />
                <span>Founder&apos;s Commitment</span>
              </div>
              <p className="legal-commitment-quote">
                &ldquo;At Sivon, we believe privacy isn&apos;t a feature; it&apos;s a
                fundamental right. We build our security as carefully as we build our
                code.&rdquo;
              </p>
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

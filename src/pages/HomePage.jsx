import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  DollarSign,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  Workflow,
  X as XClose,
  Zap,
} from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import SpotlightCard from '../components/SpotlightCard';
import { SocialLinks } from '../components/SocialIcons';
import {
  ASSETS,
  BENEFITS,
  COMPARISON,
  CONTACT,
  FAQS,
  REVIEWS,
  WORKFLOW_ITEMS,
} from '../data/siteData';

const WORKFLOW_ICONS = {
  dollar: <DollarSign size={16} />,
  bell: <Bell size={16} />,
  users: <Users size={16} />,
  share: <Share2 size={16} />,
};

const INTEGRATION_ROW_1 = [
  { icon: <SlackLike />, label: 'Messaging' },
  { icon: <Database size={24} />, label: 'Database' },
  { icon: <Cloud size={24} />, label: 'Cloud' },
  { icon: <Mail size={24} />, label: 'Email' },
  { icon: <Workflow size={24} />, label: 'Workflows' },
  { icon: <Cpu size={24} />, label: 'Automation' },
  { icon: <Globe size={24} />, label: 'Webhooks' },
  { icon: <Lock size={24} />, label: 'Auth' },
];

const INTEGRATION_ROW_2 = [
  { icon: <Code2 size={24} />, label: 'API' },
  { icon: <Layers size={24} />, label: 'Modules' },
  { icon: <Zap size={24} />, label: 'Triggers' },
  { icon: <Bell size={24} />, label: 'Alerts' },
  { icon: <Users size={24} />, label: 'Teams' },
  { icon: <Share2 size={24} />, label: 'Sync' },
  { icon: <Sparkles size={24} />, label: 'AI' },
  { icon: <DollarSign size={24} />, label: 'Billing' },
];

function SlackLike() {
  return <MessageSquare size={24} />;
}

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showAcadixModal, setShowAcadixModal] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.hash]);

  return (
    <main>
      <SeoHead
        title="Sivon Technologies | Automate Smarter. Grow Faster."
        description="Sivon Technologies builds intelligent software systems, custom automation, Acadix Smart School Management, VIVR, and live commerce & payment platforms."
        path="/"
      />
      {/* HERO */}
      <section id="hero" className="hero">
        <video
          className="hero-video"
          src={ASSETS.heroVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="hero-vignette" aria-hidden="true" />
        <ParticleCanvas density={52} />

        <div className="container hero-content">
          <a href="#founder-note" className="hero-emblem-wrap" aria-label="Sivon Emblem">
            <img src={ASSETS.emblem} alt="Sivon Technologies emblem" />
          </a>

          <h1 className="hero-title">
            Automate Smarter. Grow Faster.{' '}
            <span className="serif-italic">With Sivon.</span>
          </h1>

          <p className="hero-subtitle">
            Smart software,{' '}
            <span className="serif-italic hero-subtitle-accent">simplified.</span>
          </p>

          <div className="hero-actions">
            <a href="#services" className="btn-primary">
              Explore Services <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Us
            </a>
          </div>

          <SocialLinks />

          <a
            href="#founder-note"
            className="scroll-down-btn"
            aria-label="Scroll to founder note"
          >
            <ChevronDown size={24} />
          </a>
        </div>
      </section>

      <div className="section-divider" />

      {/* FOUNDER QUOTE */}
      <section id="founder-note" className="quote-section">
        <div className="container">
          <Reveal>
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>We Analyze Your Data</span>
            </div>
            <h3 className="quote-text">
              &ldquo;Technology should simplify, not complicate. We design for the moments
              where life and logic meet{' '}
              <span className="serif-italic">real solutions.</span>&rdquo;
            </h3>
          </Reveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* BENEFITS */}
      <section id="benefits" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Benefits</span>
            </div>
            <h2 className="section-title">
              Built for Modern <span className="serif-italic">Scale</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to automate, optimize, and scale
            </p>
          </Reveal>

          <div className="grid-3">
            {BENEFITS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <SpotlightCard className="benefit-card">
                  <div className="benefit-visual" aria-hidden="true">
                    {item.visual === 'dial' && (
                      <>
                        <div className="dial-ring">
                          <div className="dial-needle" />
                          <Zap size={20} color="#a6daff" />
                        </div>
                        <span className="telemetry-pill">Automated</span>
                      </>
                    )}
                    {item.visual === 'bars' && (
                      <>
                        <div className="bars-wrap">
                          <div className="bar-col" />
                          <div className="bar-col" />
                          <div className="bar-col" />
                          <div className="bar-col" />
                        </div>
                        <span className="telemetry-pill">Zero Friction</span>
                      </>
                    )}
                    {item.visual === 'network' && (
                      <>
                        <div className="network-hub">
                          <div className="network-orbit">
                            <span className="network-dot top" />
                            <span className="network-dot bottom" />
                            <span className="network-dot left" />
                          </div>
                          <img
                            src={ASSETS.hubIcon}
                            alt=""
                            style={{ width: 32, height: 32, borderRadius: 8 }}
                          />
                        </div>
                        <span className="telemetry-pill">Auto-Scale</span>
                      </>
                    )}
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Services</span>
            </div>
            <h2 className="section-title">
              Smarter Services, <span className="serif-italic">Built with Sivon</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to automate operations, boost productivity
            </p>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <SpotlightCard className="service-card">
                <div className="service-visual" aria-hidden="true">
                  <div className="service-visual-mask">
                    <div className="workflow-track">
                      {[...WORKFLOW_ITEMS, ...WORKFLOW_ITEMS].map((wf, i) => (
                        <div className="workflow-item" key={`${wf.label}-${i}`}>
                          <span className="workflow-item-left">
                            {WORKFLOW_ICONS[wf.icon]}
                            <span>{wf.label}</span>
                          </span>
                          <span className="workflow-status">{wf.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h3>Custom Software Development</h3>
                  <p>
                    We build tailor-made digital tools designed to automate your specific
                    business workflows and eliminate manual tasks.
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={90}>
              <SpotlightCard className="service-card">
                <div className="service-visual" aria-hidden="true">
                  <div className="consulting-hub">
                    <div className="floating-chip c1">
                      <Cloud size={18} />
                    </div>
                    <div className="floating-chip c2">
                      <Database size={18} />
                    </div>
                    <div className="consulting-center">
                      <Sparkles size={26} />
                    </div>
                    <div className="floating-chip c3">
                      <Lock size={18} />
                    </div>
                    <div className="floating-chip c4">
                      <Workflow size={18} />
                    </div>
                  </div>
                </div>
                <div>
                  <h3>Digital Transformation Consulting</h3>
                  <p>
                    We help organizations migrate from outdated systems to modern,
                    cloud-based solutions for better efficiency and security.
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* PRODUCTS */}
      <section id="products" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Our Products</span>
            </div>
            <h2 className="section-title">
              Sivon builds purpose-driven software designed to{' '}
              <span className="serif-italic">simplify the complex.</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to automate operations
            </p>
          </Reveal>

          <div className="grid-3">
            <Reveal>
              <SpotlightCard
                className="product-card"
                role="button"
                tabIndex={0}
                onClick={() => setShowAcadixModal(true)}
                onKeyDown={(e) => e.key === 'Enter' && setShowAcadixModal(true)}
              >
                <div className="product-showcase acadix-showcase" aria-hidden="true">
                  <div className="showcase-orb acadix-orb" />
                  <div className="showcase-icon-box">
                    <GraduationCap size={26} color="#a6daff" />
                  </div>
                  <div className="showcase-mini-bars">
                    <span style={{ width: '78%' }} />
                    <span style={{ width: '54%' }} />
                  </div>
                  <span className="telemetry-pill">Live Campus OS</span>
                </div>

                <div className="product-body">
                  <span className="product-tag">Flagship Platform</span>
                  <h3>Acadix | Smart School Management</h3>
                  <p>
                    The all-in-one ecosystem for modern educational institutions. Acadix
                    integrates student data, staff workflows, and parent communication into
                    one seamless platform.
                  </p>
                  <div className="acadix-modules">
                    <span className="acadix-chip">Attendance</span>
                    <span className="acadix-chip">Grading</span>
                    <span className="acadix-chip">Parent Portal</span>
                    <span className="acadix-chip">Fee Automation</span>
                  </div>
                </div>
                <div className="product-focus">
                  Key Focus: Centralizing administration &amp; educators →
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={70}>
              <SpotlightCard className="product-card">
                <div className="product-showcase vivr-showcase" aria-hidden="true">
                  <div className="showcase-orb vivr-orb" />
                  <div className="vivr-pulse-ring" />
                  <div className="showcase-icon-box vivr-icon-box">
                    <Video size={24} color="#e5a4ff" />
                  </div>
                  <span className="telemetry-pill vivr-pill">
                    <ShieldCheck size={11} style={{ marginRight: 4 }} />
                    100% Verified
                  </span>
                </div>

                <div className="product-body">
                  <span className="product-tag vivr-tag">Beyond the Swipe</span>
                  <h3>Vivr | Live the Vibe</h3>
                  <p>
                    Real people, 100% selfie-verified profiles, and seamless in-app HD
                    video dates—built for safe, authentic connections before you ever meet
                    in person.
                  </p>
                  <div className="acadix-modules">
                    <span className="acadix-chip">Selfie Verified</span>
                    <span className="acadix-chip">HD Video Dates</span>
                    <span className="acadix-chip">Safe Dating</span>
                    <span className="acadix-chip">Live the Vibe</span>
                  </div>
                </div>
                <div className="product-focus" style={{ color: '#e5a4ff' }}>
                  Key Focus: Authentic, selfie-verified connections →
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={140}>
              <SpotlightCard className="product-card">
                <div className="product-showcase radar-showcase" aria-hidden="true">
                  <div className="radar-sweep" />
                  <div className="radar-ring" />
                  <div className="radar-ring r2" />
                  <div className="showcase-icon-box">
                    <Sparkles size={24} color="#a6daff" />
                  </div>
                  <span className="telemetry-pill">R&amp;D Lab</span>
                </div>

                <div className="product-body">
                  <span className="product-tag">In Engineering</span>
                  <h3>Coming Soon</h3>
                  <p>
                    We are constantly engineering new solutions to bridge the gap between
                    human potential and digital logic. Stay tuned for our next tool designed
                    to streamline your professional life.
                  </p>
                  <div className="acadix-modules">
                    <span className="acadix-chip">AI Workflows</span>
                    <span className="acadix-chip">Cloud Native</span>
                    <span className="acadix-chip">Zero Friction</span>
                  </div>
                </div>
                <div className="product-focus" style={{ color: 'var(--text-secondary)' }}>
                  Next release in progress
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* INTEGRATIONS */}
      <section id="integrations" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Integrations</span>
            </div>
            <h2 className="section-title">
              Seamless <span className="serif-italic">Integrations</span>
            </h2>
            <p className="section-subtitle">
              Interact with all your favorite software without unnecessary fuss
            </p>
          </Reveal>

          <div className="marquee-box" aria-label="Supported integrations">
            <div className="marquee-row right">
              {[...INTEGRATION_ROW_1, ...INTEGRATION_ROW_1].map((item, idx) => (
                <div className="integration-tile" key={`r1-${idx}`} title={item.label}>
                  {item.icon}
                </div>
              ))}
            </div>
            <div className="marquee-row left">
              {[...INTEGRATION_ROW_2, ...INTEGRATION_ROW_2].map((item, idx) => (
                <div className="integration-tile" key={`r2-${idx}`} title={item.label}>
                  {item.icon}
                </div>
              ))}
            </div>
          </div>

          <p className="integrations-quote">
            &ldquo;At Sivon, we believe technology should be invisible. Our goal is to
            create seamless integration between your daily tasks and the digital tools that
            power them.&rdquo;
          </p>
        </div>
      </section>

      <div className="section-divider" />

      {/* REVIEWS */}
      <section id="reviews" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Reviews</span>
            </div>
            <h2 className="section-title">
              Trusted by <span className="serif-italic">Visionaries</span>
            </h2>
            <p className="section-subtitle">
              Hear from real users who achieved success with our automation
            </p>
          </Reveal>

          <div className="grid-3">
            {REVIEWS.map((rev, idx) => (
              <Reveal key={rev.name} delay={(idx % 3) * 70}>
                <SpotlightCard className="review-card">
                  <div>
                    <div className="review-stars" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={14} fill="#a6daff" strokeWidth={0} />
                      ))}
                    </div>
                    <p className="review-quote">{rev.quote}</p>
                  </div>
                  <div className="review-author">
                    <img className="review-avatar" src={rev.avatar} alt={rev.name} />
                    <div>
                      <div className="review-name">{rev.name}</div>
                      <div className="review-role">{rev.role}</div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQS */}
      <section id="faqs" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>FAQs</span>
            </div>
            <h2 className="section-title">
              Frequently Asked <span className="serif-italic">Questions</span>
            </h2>
            <p className="section-subtitle">
              Find quick answers to the most common support questions
            </p>
          </Reveal>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={faq.question}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel-inner">
                      <p className="faq-answer">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* COMPARISON */}
      <section id="comparison" className="section">
        <div className="container">
          <Reveal className="section-header">
            <div className="pill-badge">
              <Sparkles size={14} />
              <span>Comparison</span>
            </div>
            <h2 className="section-title">
              Why Choose Us <span className="serif-italic">Over Others</span>
            </h2>
            <p className="section-subtitle">
              See how we compare against others in performance, growth
            </p>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <SpotlightCard className="comparison-card comparison-sivon">
                <div className="comparison-head">
                  <img src={ASSETS.logo} alt="Sivon Technologies" />
                </div>
                <ul className="comparison-list">
                  {COMPARISON.sivon.map((point) => (
                    <li key={point}>
                      <Check size={18} color="#a6daff" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={90}>
              <SpotlightCard className="comparison-card">
                <div className="comparison-head">
                  <span>Others</span>
                </div>
                <ul className="comparison-list others">
                  {COMPARISON.others.map((point) => (
                    <li key={point}>
                      <XClose size={18} color="rgba(184,199,217,0.45)" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* GET TO KNOW US */}
      <section id="founder" className="section">
        <div className="container">
          <Reveal className="section-header">
            <h2 className="section-title">
              Get to Know <span className="serif-italic">Us</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to collaborate, create, and scale, all in one place.
            </p>
          </Reveal>

          <Reveal>
            <SpotlightCard className="founder-card">
              <img
                src={ASSETS.founderPhoto}
                alt="Tanmay Chaudhary, Founder & CEO of Sivon"
                className="founder-img"
              />
              <div>
                <h3 className="founder-name">Tanmay Chaudhary</h3>
                <div className="founder-role">Founder &amp; CEO</div>
                <p className="founder-bio">
                  &ldquo;At Sivon, we believe privacy isn&apos;t a feature; it&apos;s a
                  fundamental right. We build our security as carefully as we build our
                  code.&rdquo;
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* CONTACT CTA */}
      <section id="contact" className="cta-section">
        <ParticleCanvas density={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div className="cta-eyebrow">Reach out anytime</div>
            <h2 className="section-title">
              Ready to Automate Smarter?{' '}
              <span className="serif-italic">Let&apos;s Build Together</span>
            </h2>
            <div style={{ marginTop: 22 }}>
              <SocialLinks />
            </div>
            <div className="cta-contact-row">
              <a href={`mailto:${CONTACT.email}`} className="cta-contact-link">
                <Mail size={16} color="#a6daff" />
                <span>{CONTACT.email}</span>
              </a>
              <a href={CONTACT.phoneHref} className="cta-contact-link">
                <Phone size={16} color="#a6daff" />
                <span>{CONTACT.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ACADIX MODAL */}
      {showAcadixModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Acadix Smart School Management"
          onClick={() => setShowAcadixModal(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <span className="product-tag" style={{ marginBottom: 0 }}>
                Acadix Platform
              </span>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowAcadixModal(false)}
                style={{ color: 'var(--text-muted)' }}
              >
                <XClose size={20} />
              </button>
            </div>
            <h3 style={{ fontSize: 24, color: '#fff', marginBottom: 12 }}>
              Acadix | Smart School Management
            </h3>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 20 }}>
              The all-in-one ecosystem for modern educational institutions. Acadix
              integrates student data, attendance, grading, staff workflows, and parent
              communication into one secure, customizable platform.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href={`mailto:${CONTACT.email}?subject=Acadix%20Demo%20Request`}
                className="btn-primary"
              >
                Request a Demo <ArrowRight size={16} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowAcadixModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

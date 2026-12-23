import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Cpu, CreditCard, Layers, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import SeoHead from '../components/SeoHead';
import SpotlightCard from '../components/SpotlightCard';
import { ASSETS, CONTACT } from '../data/siteData';

const PILLARS = [
  {
    num: '01',
    icon: <Cpu size={18} />,
    title: 'Precision Engineering',
    description:
      'Reliable APIs, resilient auth flows, and low-latency backend systems built to perform under real-world load.',
  },
  {
    num: '02',
    icon: <CreditCard size={18} />,
    title: 'Commerce & Payments',
    description:
      'Checkout reliability, live Razorpay payment infrastructure, and bespoke digital-to-physical commerce workflows.',
  },
  {
    num: '03',
    icon: <Layers size={18} />,
    title: 'Restraint by Design',
    description:
      'No clutter, no hype, and no unnecessary abstraction—every interface and system is shipped to hold.',
  },
];

const JSON_LD_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Tanmay Chaudhary',
      jobTitle: 'Founder',
      worksFor: {
        '@type': 'Organization',
        name: 'Sivon Technologies',
        url: 'https://www.sivontechnologies.com',
      },
      url: 'https://www.sivontechnologies.com/founder',
      homeLocation: {
        '@type': 'Place',
        name: 'Bulandshahr & Delhi NCR, India',
      },
      sameAs: [
        'https://www.sivontechnologies.com',
        'https://github.com/sivontechnologies',
        'https://www.linkedin.com/company/sivontechnologies',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Sivon Technologies',
      url: 'https://www.sivontechnologies.com',
      founder: {
        '@type': 'Person',
        name: 'Tanmay Chaudhary',
      },
      sameAs: [
        'https://www.sivontechnologies.com',
        'https://github.com/sivontechnologies',
        'https://www.instagram.com/sivontechnologies',
      ],
    },
  ],
};

export default function FounderPage() {
  useEffect(() => {
    window.scrollTo(0, 0);

    const prevTitle = document.title;
    document.title = 'Tanmay Chaudhary — Founder, Sivon Technologies';

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Tanmay Chaudhary is the Founder of Sivon Technologies, building software systems, live payment infrastructure, real-time apps like VIVR, and custom commerce platforms from Bulandshahr & Delhi NCR.'
      );
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'founder-jsonld';
    script.textContent = JSON.stringify(JSON_LD_SCHEMA);
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      document.getElementById('founder-jsonld')?.remove();
    };
  }, []);

  return (
    <main className="fp-page">
      <SeoHead
        title="Tanmay Chaudhary — Founder, Sivon Technologies"
        description="Tanmay Chaudhary is the Founder of Sivon Technologies, building software systems, live payment infrastructure, real-time apps like VIVR, and custom commerce platforms from Bulandshahr & Delhi NCR."
        path="/founder"
      />
      <div className="fp-grid-bg" aria-hidden="true" />
      <div className="fp-radial-glow" aria-hidden="true" />

      <div className="fp-container">
        <Link to="/" className="fp-back">
          <ArrowLeft size={15} />
          <span>Back to Sivon Technologies</span>
        </Link>

        {/* 1. Hero / Header */}
        <header className="fp-hero">
          <Reveal>
            <div className="fp-eyebrow">SIVON TECHNOLOGIES / ABOUT FOUNDER</div>
            <h1 className="fp-h1">quietly built.</h1>
            <p className="fp-subtitle">
              Founded by Tanmay Chaudhary — systems, payments, and commerce engineered
              from Bulandshahr &amp; Delhi NCR.
            </p>
            <div className="fp-meta-strip">
              <span className="fp-meta-item">
                <MapPin size={13} /> Bulandshahr &amp; Delhi NCR
              </span>
              <span className="fp-meta-dot" />
              <span className="fp-meta-item">Razorpay · VIVR · Acadix</span>
              <span className="fp-meta-dot" />
              <span className="fp-meta-item">Software &amp; Commerce Systems</span>
            </div>
          </Reveal>
        </header>

        {/* 2. Split Founder Feature */}
        <section className="fp-split-wrap" aria-label="Founder biography">
          <Reveal>
            <SpotlightCard className="fp-split-card">
              <figure className="fp-portrait-wrap">
                <div className="fp-portrait-frame">
                  <img
                    src={ASSETS.founderPhoto}
                    alt="Tanmay Chaudhary — Founder, Sivon Technologies"
                    className="fp-portrait-img"
                  />
                  <div className="fp-portrait-vignette" aria-hidden="true" />
                  <span className="fp-portrait-badge">Founder &amp; CEO</span>
                </div>
                <figcaption className="fp-caption">
                  Tanmay Chaudhary — Founder, Sivon Technologies
                </figcaption>
              </figure>

              <div className="fp-bio-col">
                <div className="fp-bio">
                  <p>
                    Tanmay Chaudhary is the Founder of Sivon Technologies—a software studio
                    built on a simple idea: good technology should just work, without the
                    noise.
                  </p>
                  <p>
                    Based out of Bulandshahr and Delhi NCR, Tanmay started Sivon
                    Technologies to build products from the ground up. Instead of chasing
                    hype or bloated agency decks, the focus stays on things that actually
                    matter in production—clean backend systems, reliable payment flows
                    (like live Razorpay integrations), real-time apps including VIVR, and
                    custom e-commerce platforms designed to convert.
                  </p>
                  <p>
                    Every project at Sivon starts with solving a real problem, stripping
                    away what isn&apos;t needed, and shipping something that holds up
                    under real traffic. Whether it’s building a dating app from scratch,
                    wiring up authentication and payment gateways, or creating a tailored
                    digital storefront for a modern brand, the goal is always the same:
                    fast execution, sharp design, and zero clutter.
                  </p>
                  <p>
                    Today, Sivon Technologies continues to build, launch, and refine
                    software for the next wave of digital products—quietly,
                    consistently, and on its own terms.
                  </p>
                </div>

                <div className="fp-facts-grid">
                  <div className="fp-fact">
                    <span className="fp-fact-label">Focus</span>
                    <span className="fp-fact-value">Systems &amp; Live Payments</span>
                  </div>
                  <div className="fp-fact">
                    <span className="fp-fact-label">Ecosystem</span>
                    <span className="fp-fact-value">Acadix · VIVR · Commerce</span>
                  </div>
                  <div className="fp-fact">
                    <span className="fp-fact-label">Base</span>
                    <span className="fp-fact-value">Bulandshahr &amp; Delhi NCR</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        {/* 3. Core Pillars */}
        <section className="fp-pillars-section" aria-label="Core pillars">
          <Reveal>
            <div className="fp-section-label">CORE PILLARS</div>
          </Reveal>
          <div className="fp-pillars-grid">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 70}>
                <SpotlightCard className="fp-pillar-card">
                  <div className="fp-pillar-top">
                    <div className="fp-pillar-icon">{pillar.icon}</div>
                    <span className="fp-pillar-num">{pillar.num}</span>
                  </div>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.description}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. Closing Strip */}
        <section className="fp-closing">
          <Reveal>
            <SpotlightCard className="fp-closing-card">
              <div className="fp-closing-inner">
                <div>
                  <p className="fp-closing-tagline">less noise. more signal.</p>
                  <div className="fp-closing-links">
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </div>
                </div>
                <Link to="/#contact" className="fp-cta">
                  <span>Work With Sivon</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </div>
    </main>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { ASSETS } from '../data/siteData';

const PILLARS = [
  {
    num: '01',
    title: 'Precision Engineering',
    description:
      'Reliable APIs, resilient auth flows, and low-latency backend systems built to perform under real-world load.',
  },
  {
    num: '02',
    title: 'Commerce & Payments',
    description:
      'Checkout reliability, live Razorpay payment infrastructure, and bespoke digital-to-physical commerce workflows.',
  },
  {
    num: '03',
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
        'https://www.instagram.com/_aesthete__03',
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
      <div className="fp-container">
        <Link to="/" className="fp-back">
          <ArrowLeft size={15} />
          <span>Sivon Technologies</span>
        </Link>

        {/* 1. Hero / Header */}
        <header className="fp-hero">
          <Reveal>
            <div className="fp-eyebrow">SIVON TECHNOLOGIES / FOUNDER</div>
            <h1 className="fp-h1">quietly built.</h1>
            <p className="fp-subtitle">
              Founded by Tanmay Chaudhary — systems, payments, and commerce engineered
              from Bulandshahr &amp; Delhi NCR.
            </p>
          </Reveal>
        </header>

        {/* 2. Split Founder Feature */}
        <section className="fp-split" aria-label="Founder biography">
          <Reveal>
            <figure className="fp-portrait-wrap">
              <div className="fp-portrait-frame">
                <img
                  src={ASSETS.founderPhoto}
                  alt="Tanmay Chaudhary — Founder, Sivon Technologies"
                  className="fp-portrait-img"
                />
                <div className="fp-portrait-vignette" aria-hidden="true" />
              </div>
              <figcaption className="fp-caption">
                Tanmay Chaudhary — Founder, Sivon Technologies
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={90}>
            <div className="fp-bio">
              <p>
                Tanmay Chaudhary is the Founder of Sivon Technologies, an independent
                software and systems studio focused on building durable digital
                infrastructure without the noise.
              </p>
              <p>
                His work spans production software systems, live payment flows powered by
                Razorpay, real-time consumer applications including VIVR, and custom
                commerce platforms engineered for speed and operational clarity.
              </p>
              <p>
                Operating out of Bulandshahr and Delhi NCR, Sivon Technologies pairs
                disciplined backend architecture with restrained, deliberate interfaces—shipping
                tools that work quietly and hold up under pressure.
              </p>
            </div>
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
                <article className="fp-pillar-card">
                  <span className="fp-pillar-num">{pillar.num}</span>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. Closing Strip */}
        <section className="fp-closing">
          <Reveal>
            <div className="fp-closing-inner">
              <p className="fp-closing-tagline">less noise. more signal.</p>
              <Link to="/#contact" className="fp-cta">
                <span>Work With Sivon</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}

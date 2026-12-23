import ParticleCanvas from './ParticleCanvas';

/**
 * Fixed full-page atmospheric background: subtle grid, breathing aurora glows,
 * and drifting white particles across the entire website.
 */
export default function GlobalBackground() {
  return (
    <div className="global-bg" aria-hidden="true">
      <div className="global-grid" />
      <div className="aurora-orb orb-1" />
      <div className="aurora-orb orb-2" />
      <div className="aurora-orb orb-3" />
      <ParticleCanvas density={55} />
    </div>
  );
}

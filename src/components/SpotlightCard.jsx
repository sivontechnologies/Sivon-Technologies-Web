import { useRef } from 'react';

/**
 * Glass card with subtle top specular edge and mouse-tracking cyan spotlight glow.
 */
export default function SpotlightCard({ children, className = '', onClick, onKeyDown, role, tabIndex }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className={`glass-card spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
    >
      {children}
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";
const spartanHd = "/assets/spartan-guardian.svg";

// Night sky and mirrored Spartans, with their spears crossing above the temple.

// Small seeded RNG so the scene looks the same on every render
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Brazier({ className }) {
  return (
    <div className={`lp-brazier ${className}`} aria-hidden="true">
      <span className="lp-fire">
        <i /><i /><i />
      </span>
      <svg viewBox="0 0 60 70">
        <path d="M4,10 H56 L48,30 H12 Z" className="bowl" />
        <path d="M30,30 V62 M18,66 L30,56 L42,66" className="stand" fill="none" />
      </svg>
    </div>
  );
}

export function LoginGuardians() {
  const duelRef = useRef(null);
  const [geometry, setGeometry] = useState({ handX: 0.42, crossY: 0.04 });

  useEffect(() => {
    const duel = duelRef.current;
    const temple = duel.parentElement;
    const alignSpears = () => {
      const height = duel.getBoundingClientRect().height;
      if (!height) return;
      const statue = duel.querySelector('.lp-statue.left').getBoundingClientRect();
      const bounds = duel.getBoundingClientRect();
      const handX = (bounds.left + bounds.width / 2 - statue.left - height * 0.732) / height;
      setGeometry({
        handX,
        crossY: (height - temple.getBoundingClientRect().height - 16) / height,
      });
    };
    const observer = new ResizeObserver(alignSpears);
    observer.observe(duel);
    observer.observe(temple);
    window.addEventListener('resize', alignSpears);
    alignSpears();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', alignSpears);
    };
  }, []);

  const slope = (geometry.crossY - 0.225) / geometry.handX;
  const endX = 0.045;
  const endY = geometry.crossY + slope * endX;
  const angle = Math.atan2(slope, 1) * 180 / Math.PI;
  const frontLength = Math.hypot(endX + geometry.handX, endY - 0.225);
  const backLength = 0.692 * Math.hypot(1, slope);

  return (
    <div ref={duelRef} className="lp-duel" aria-hidden="true">
      <svg className="lp-spears" viewBox="-1 0 2 1" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lp-spear-metal" gradientUnits="userSpaceOnUse" x1="0" y1="-0.007" x2="0" y2="0.007">
            <stop offset="0" stopColor="#b49b72" />
            <stop offset="0.28" stopColor="#504634" />
            <stop offset="0.55" stopColor="#24201b" />
            <stop offset="1" stopColor="#100e0c" />
          </linearGradient>
          <linearGradient id="lp-spear-gold" gradientUnits="userSpaceOnUse" x1="0" y1="-0.024" x2="0" y2="0.024">
            <stop offset="0" stopColor="#fff1b0" />
            <stop offset="0.4" stopColor="#edc45f" />
            <stop offset="0.6" stopColor="#cd9227" />
            <stop offset="1" stopColor="#81531b" />
          </linearGradient>
        </defs>
        {[1, -1].map((side) => (
          <g key={side} transform={side < 0 ? 'scale(-1 1)' : undefined}>
            <g className="lp-spear" transform={`translate(${-geometry.handX} 0.225) rotate(${angle})`}>
              <rect className="spear-shaft" x={-backLength} y="-0.007" width={backLength + frontLength + 0.01} height="0.014" rx="0.003" />
              <line className="spear-highlight" x1={-backLength + 0.02} y1="-0.004" x2={frontLength} y2="-0.004" />
              <rect className="spear-socket" x={frontLength - 0.026} y="-0.0105" width="0.036" height="0.021" rx="0.002" />
              <rect className="spear-socket" x={-backLength - 0.009} y="-0.0105" width="0.03" height="0.021" rx="0.002" />
              <g transform={`translate(${frontLength + 0.008} 0)`}>
                <path className="spear-head" d="M0,-0.016 Q0.027,-0.024 0.075,0 Q0.027,0.024 0,0.016 L0.008,0 Z" />
                <path className="spear-facet" d="M0,-0.016 Q0.027,-0.024 0.075,0 L0.008,0 Z" />
                <line className="spear-rib" x1="0.008" y1="0" x2="0.07" y2="0" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      <img src={spartanHd} alt="" className="lp-statue left" />
      <img src={spartanHd} alt="" className="lp-statue right" />
    </div>
  );
}

export default function LoginScene() {
  const stars = useMemo(() => {
    const rand = rng(42);
    return Array.from({ length: 70 }, () => ({
      left: `${(rand() * 100).toFixed(2)}%`,
      top: `${(rand() * 55).toFixed(2)}%`,
      size: rand() < 0.15 ? 3 : rand() < 0.5 ? 2 : 1,
      delay: `${(rand() * 6).toFixed(2)}s`,
      duration: `${(3 + rand() * 4).toFixed(2)}s`,
    }));
  }, []);

  return (
    <div className="lp-scene" aria-hidden="true">
      <div className="lp-sky" />
      <div className="lp-olympus" />
      <div className="lp-horizon" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="lp-star"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}

      <div className="lp-mist" />
    </div>
  );
}

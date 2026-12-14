import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/LoginIntro.css';

const navigationType = window.performance?.getEntriesByType?.('navigation')?.[0]?.type;
let returningFromSitePage = false;
try {
  const previousPage = new URL(document.referrer);
  returningFromSitePage = previousPage.origin === window.location.origin && previousPage.pathname !== '/';
} catch { /* A direct visit has no referrer. */ }
const openedOnLogin = window.location.pathname === '/' && (
  navigationType === 'reload' || (navigationType !== 'back_forward' && !returningFromSitePage)
);
let loginVisited = false;

export function shouldPlayLoginIntro() {
  return openedOnLogin && !loginVisited && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function markLoginVisited() {
  loginVisited = true;
}

export default function LoginIntro({ onComplete }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const images = [
      require('../assets/olympus-battlefield.webp'),
      require('../assets/olympus-night.webp'),
      '/assets/spartan-guardian.svg',
    ];
    const preload = images.map((source) => new Promise((resolve) => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve;
      image.src = source;
    }));
    Promise.all([...preload, document.fonts?.ready]).then(() => { if (active) setReady(true); });
    const loadingTimeout = setTimeout(() => { if (active) setReady(true); }, 3000);
    return () => { active = false; clearTimeout(loadingTimeout); };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      // Consume the skip key so it cannot type into or submit the revealed form.
      // Preserve browser shortcuts, including refresh.
      if (!event.ctrlKey && !event.metaKey && !event.altKey && event.key !== 'F5') {
        event.preventDefault();
      }
      onComplete(true);
    };
    const onDoubleClick = (event) => {
      event.preventDefault();
      onComplete(true);
    };
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreferenceChange = () => { if (preference.matches) onComplete(false); };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('dblclick', onDoubleClick);
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('dblclick', onDoubleClick);
      preference.removeEventListener('change', onPreferenceChange);
    };
  }, [onComplete]);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => onComplete(false), 5600);
    return () => clearTimeout(timer);
  }, [ready, onComplete]);

  return (
    <section
      className={`lp-intro ${ready ? 'lp-intro-ready' : ''}`}
      aria-label="Journey to Olympus"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'lp-intro-exit') {
          onComplete(false);
        }
      }}
    >
      <div className="lp-intro-sky" aria-hidden="true" />
      <div className="lp-intro-battlefield" aria-hidden="true" />
      <div className="lp-intro-clouds" aria-hidden="true" />
      <div className="lp-intro-vignette" aria-hidden="true" />
      <div className="lp-intro-title" aria-hidden="true">
        <span>Beyond the battlefield</span>
        <strong>SPARTA</strong>
        <i />
      </div>
      <div className="lp-intro-footer">
        <span className="lp-intro-caption">Any key or double-click to skip</span>
        <button type="button" className="lp-intro-skip" onClick={() => onComplete(true)} autoFocus>
          Skip intro <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

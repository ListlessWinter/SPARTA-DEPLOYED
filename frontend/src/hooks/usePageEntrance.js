import { useLayoutEffect, useRef } from 'react';

// Reveal the same whole surfaces as the dashboard, rather than fading their text.
const SURFACES = [
  '.sp-page-heading', '.arena-hero', '.eo-hero',
  '.arena-toolbar', '.player-event-toolbar', '.spec-toolbar',
  '.arena-panel', '.arena-empty-state', '.arena-event-card', '.pantheon-card',
  '.ec-card', '.spec-institution-card', '.eo-fact', '.eo-action',
  '.event-item', '.team-item', '.game-main-div > div', '.spectator-game-main-div > div',
  '.event-details > div', '.event-specifics > button', '.feedback-item', '.team-score',
  '.profile-view > div', '.calendar-container', '.upcoming-events',
  '.event-form-left', '.event-form-right', '.team-form-container',
  '.game-details', '.game-organizers', '.game-reqs-rules', '.game-bracket-info',
  '.bracket-container', '.team-players-header', '.team-players-table',
  '.approval-table', '.table-container', '.no-players-found', '.no-matches-found',
].join(',');

const OMIT = [
  '.db', '.arena-card-skeleton', '.ec-skeleton', '.teams-skeleton-item',
  '.games-skeleton', '.eo-fact--loading', '[aria-busy="true"]',
  '[role="dialog"]', '[role="alertdialog"]', '[role="alert"]', '[role="menu"]',
  '[class*="modal"]', '.arena-menu', '.menu-dropdown',
].join(',');

export default function usePageEntrance(routeKey) {
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const root = contentRef.current;
    if (!root) return undefined;
    const seen = new WeakSet();
    const marked = new Set();
    let order = 0;

    const reveal = () => {
      const surfaces = [...root.querySelectorAll(SURFACES)]
        .filter(element => !element.closest(OMIT));
      const selected = new Set(surfaces);
      for (const element of surfaces) {
        // A card enters once with its contents; nested rows and fields stay together.
        let parent = element.parentElement;
        let covered = false;
        while (parent && parent !== root) {
          if (selected.has(parent)) { covered = true; break; }
          parent = parent.parentElement;
        }
        if (covered || seen.has(element) || !element.getClientRects().length) continue;
        seen.add(element);
        marked.add(element);
        element.style.setProperty('--page-enter-delay', `${Math.min(order++ * 80, 260)}ms`);
        element.setAttribute('data-page-entrance', '');
      }
    };

    // Mark initial panels before paint, then reveal cards arriving from async data.
    reveal();
    const observer = new MutationObserver(reveal);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'aria-busy'],
    });
    return () => {
      observer.disconnect();
      marked.forEach(element => {
        element.removeAttribute('data-page-entrance');
        element.style.removeProperty('--page-enter-delay');
      });
    };
  }, [routeKey]);

  return contentRef;
}

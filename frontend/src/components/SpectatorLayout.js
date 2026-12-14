import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronRight, Eye, Landmark, Swords, Trophy, Users } from 'lucide-react';
import usePageEntrance from '../hooks/usePageEntrance';

function decode(value = '') { try { return decodeURIComponent(value); } catch { return value; } }
export default function SpectatorLayout() {
  const { pathname } = useLocation();
  const contentRef = usePageEntrance(pathname);
  const parts = pathname.split('/').filter(Boolean);
  const choosing = parts[1] === 'institution';
  const institution = choosing ? '' : decode(parts[1]);
  const event = decode(parts[2]);
  const institutionPath = `/spectator/${encodeURIComponent(institution)}`;
  const eventPath = `${institutionPath}/${encodeURIComponent(event)}`;
  const kind = !institution ? 'institutions' : !event ? 'events' : parts[3] === 'game' ? parts[4] ? 'bracket' : 'games' : parts[3] === 'teams' ? 'teams' : parts[3] === 'team' ? 'roster' : parts[3] === 'liveScores' ? 'scores' : 'overview';
  const titles = { institutions: 'Choose your arena', events: institution, overview: event, teams: 'Competing teams', games: 'Games & matchups', bracket: 'Tournament bracket', roster: `${decode(parts[4])} roster`, scores: 'Live scores & standings' };
  const descriptions = { institutions: 'Find your institution and follow the teams, games, and results.', events: 'Explore events and find the competition you want to follow.', overview: 'Your starting point for teams, tournament brackets, and results.', teams: 'Meet the teams representing their communities.', games: 'Choose a game to explore its matchups and tournament bracket.', bracket: 'Follow each round and the road to the championship.', roster: 'Meet the players competing for this team.', scores: 'See how the teams rank as the competition unfolds.' };
  const Icon = kind === 'institutions' || kind === 'events' ? Landmark : kind === 'teams' || kind === 'roster' ? Users : kind === 'games' || kind === 'bracket' ? Swords : Trophy;
  return <div className="sp-public-page spec-shell" data-spectator-page={kind}>
    <header className="spec-topbar"><div className="spec-topbar-inner">
      <Link className="spec-brand" to="/spectator/institution"><img src="/assets/SPARTA_Logo.svg" alt="" /><span><strong>SPARTA</strong><small>Spectator arena</small></span></Link>
      <nav className="spec-navigation" aria-label="Spectator navigation">
        <NavLink to="/spectator/institution" end>Institutions</NavLink>
        {institution && <NavLink to={institutionPath} end>Events</NavLink>}
        {event && <><NavLink to={eventPath} end>Overview</NavLink><NavLink to={`${eventPath}/teams`} className={kind === 'roster' ? 'active' : undefined}>Teams</NavLink><NavLink to={`${eventPath}/game`}>Games</NavLink><NavLink to={`${eventPath}/liveScores`}>Live scores</NavLink></>}
      </nav>
      <Link className="spec-signin" to="/">Sign in <ChevronRight size={14} /></Link>
    </div></header>
    <main className="spec-container">
      <nav className="spec-breadcrumbs" aria-label="Breadcrumb"><Link to="/spectator/institution">Spectator arena</Link>{institution && <><ChevronRight size={12} /><Link to={institutionPath}>{institution}</Link></>}{event && <><ChevronRight size={12} /><Link to={eventPath}>{event}</Link></>}</nav>
      <section className="spec-hero" key={`hero-${pathname}`}><span className="spec-hero-icon" aria-hidden="true"><Icon size={28} strokeWidth={1.4} /></span><div><span className="spec-eyebrow">{event ? event : 'Follow the competition'}</span><h1>{titles[kind]}</h1><p>{descriptions[kind]}</p></div><span className="spec-view-label"><Eye size={14} /> Spectator view</span></section>
      <div ref={contentRef} className="spec-body" key={pathname}><Outlet /></div>
    </main>
  </div>;
}

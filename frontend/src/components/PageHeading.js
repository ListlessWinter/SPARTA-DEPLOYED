import { useLocation } from 'react-router-dom';
import { CalendarDays, ClipboardList, Flame, LayoutDashboard, MessageSquare, Shield, Swords, Trophy, UserRound, Users } from 'lucide-react';
import { Meander } from './SpartanDecor';

const pages = [
  [/\/approval$/, 'Approvals', 'Review player applications and welcome your next competitors.', Users, 'approvals', false],
  [/\/event\/create$/, 'Create event', 'Set the stage. Add event details, organizers, and participation requirements.', CalendarDays, 'event-form'],
  [/\/addteam$/, 'Create team', 'Build your roster with a team identity, manager, and coordinators.', Shield, 'team-form'],
  [/\/addgame$/, 'Create game', 'Choose your teams, competition format, and match requirements.', Swords, 'game-form'],
  [/\/pending$/, 'Pending players', 'Review applications and complete your team roster.', ClipboardList, 'pending'],
  [/\/profile$/, 'Player profile', 'Your identity, player details, and participation documents in one place.', UserRound, 'profile'],
  [/\/players$/, 'Team roster', 'Meet the players representing this team and follow their progress.', Users, 'roster'],
  [/\/team$/, 'Teams', 'Explore the teams competing for this event’s title.', Shield, 'teams'],
  [/\/game\/[^/]+$/, 'Tournament bracket', 'Follow each matchup and the road to the championship.', Swords, 'bracket'],
  [/\/game$/, 'Games', 'Find a sport, explore its brackets, and follow the competition.', Swords, 'games'],
  [/\/liveScores$/, 'Live scores', 'Follow the standings as the competition unfolds.', Trophy, 'scores'],
  [/\/feedback$/, 'Feedback', 'Share experiences and help make the next event even better.', MessageSquare, 'feedback'],
  [/\/ranking$/, 'Event rankings', 'Celebrate the teams leading the field.', Trophy, 'rankings'],
  [/\/pantheon$/, 'Pantheon', 'Honor the teams and players who made their mark.', Trophy, 'pantheon', false],
  [/^\/admin\/dashboard$/, 'Dashboard', 'Your competition at a glance.', LayoutDashboard, 'dashboard', false],
  [/\/dashboard$/, 'Dashboard', 'Your next game starts here. Keep up with the schedule and your upcoming matches.', LayoutDashboard, 'player-dashboard'],
  [/\/event\/[^/]+$/, 'Event overview', 'Everything you need to follow the event, from teams to the final score.', Flame, 'event'],
  [/\/event$/, 'Events', 'Discover the events bringing your community together.', Flame, 'events', false],
];

export function getPagePresentation(pathname) {
  const rule = pages.find(([pattern]) => pattern.test(pathname));
  const [, title, description, Icon, kind, banner = true] = rule || [null, 'SPARTA', 'Your sporting community, connected.', Flame, 'overview'];
  const segments = pathname.split('/').filter(Boolean);
  const eventIndex = segments.findIndex(segment => segment === 'event' || segment === 'pantheon');
  let context = segments[eventIndex + 1];
  if (eventIndex < 0 || context === 'create') context = '';
  try { context = decodeURIComponent(context || ''); } catch { context = ''; }
  return { title, description, Icon, kind, banner: banner || !pathname.startsWith('/admin/'), context };
}

export default function PageHeading() {
  const { pathname } = useLocation();
  const { title, description, Icon, kind, banner, context } = getPagePresentation(pathname);
  if (!banner) return null;
  return (
    <section className="sp-page-heading" aria-label={`${title} overview`}>
      <div className="sp-heading-icon" aria-hidden="true"><Icon size={28} strokeWidth={1.5} /></div>
      <div className="sp-heading-copy"><span className="sp-eyebrow">{kind === 'event' ? 'Event overview' : context || 'SPARTA workspace'}</span><h2>{kind === 'event' ? context || title : title}</h2><p>{description}</p></div>
      <span className="sp-heading-emblem" aria-hidden="true"><Icon size={108} strokeWidth={0.7} /></span>
      <Meander className="sp-heading-key" height={8} />
    </section>
  );
}

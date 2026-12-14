import MainLayout from '../../components/MainLayout';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Flame, Landmark, MapPin, MessageSquare, Swords, Trophy, UserRound, Users } from 'lucide-react';
import { Meander } from '../../components/SpartanDecor';
import '../../styles/EventOverview.css';
import { API_URL } from '../../config';

const dateFormat = new Intl.DateTimeFormat('en-PH', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Shanghai' });
const formatDate = value => {
  if (!value) return 'Not set';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Not set' : dateFormat.format(date);
};

export default function SpecificEvent() {
  const navigate = useNavigate();
  const { eventName } = useParams();
  const decodedName = decodeURIComponent(eventName);
  const storedInstitution = JSON.parse(localStorage.getItem('auth'))?.institution;
  const institution = storedInstitution?.name || storedInstitution || '';
  const [event, setEvent] = useState(null);
  const [teamCount, setTeamCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { document.title = `SPARTA | ${decodedName}`; }, [decodedName]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setEvent(null);
    setTeamCount(null);
    setError('');
    const load = async () => {
      try {
        const [eventResponse, teamsResponse] = await Promise.all([
          fetch(`${API_URL}/api/specific-event?${new URLSearchParams({ eventName: decodedName })}`),
          fetch(`${API_URL}/api/teams?${new URLSearchParams({ institution, event: decodedName })}`),
        ]);
        if (!eventResponse.ok || !teamsResponse.ok) throw new Error('Unable to load event details. Please try again.');
        const [details, teams] = await Promise.all([eventResponse.json(), teamsResponse.json()]);
        if (active) {
          setEvent(details);
          setTeamCount(Array.isArray(teams) ? teams.length : 0);
        }
      } catch (err) {
        if (active) setError(err.message || 'Unable to load event details. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [decodedName, institution, attempt]);

  const now = Date.now();
  const start = event?.eventStartDate ? new Date(event.eventStartDate).getTime() : NaN;
  const end = event?.eventEndDate ? new Date(event.eventEndDate).getTime() : NaN;
  const status = !event ? null : now < start ? 'Upcoming' : now > end ? 'Completed' : now >= start && now <= end ? 'In progress' : 'Dates pending';
  const gamesDisabled = teamCount === null || teamCount < 2;
  const base = `/admin/event/${encodeURIComponent(decodedName)}`;
  const actions = [
    { title: 'Teams', Icon: Users, description: 'Manage team identities, rosters, and players.', link: 'View teams', path: '/team', count: teamCount },
    { title: 'Games', Icon: Swords, description: gamesDisabled ? loading ? 'Loading participating teams…' : 'Add at least two teams to unlock games.' : 'Set up competitions and explore tournament brackets.', link: 'View games', path: '/game', disabled: gamesDisabled },
    { title: 'Live scores', Icon: Trophy, description: 'Follow match results and the latest team standings.', link: 'View scores', path: '/liveScores' },
    { title: 'Feedback', Icon: MessageSquare, description: 'Read player experiences and suggestions for this event.', link: 'View feedback', path: '/feedback' },
  ];

  return (
    <MainLayout className="sh--event-overview" showPageHeading={false}>
      <div className="eo-page">
        <section className="eo-hero" aria-labelledby="eo-title">
          <div className="eo-hero-copy">
            <span className="eo-eyebrow"><Flame size={14} /> Event overview</span>
            <h2 id="eo-title">{decodedName}</h2>
            <p className="eo-description" key={event ? 'description' : 'placeholder'}>{event?.description || 'Manage your teams, competitions, and event activity in one place.'}</p>
            {institution && <span className="eo-institution"><Landmark size={14} /> {institution}</span>}
          </div>
          {status && <span className={`eo-status eo-status--${status.toLowerCase().replaceAll(' ', '-')}`}><span aria-hidden="true" />{status}</span>}
          <Trophy className="eo-watermark" size={160} strokeWidth={0.65} aria-hidden="true" />
          <Meander className="eo-hero-key" height={7} />
        </section>

        {error && <div className="eo-error" role="alert"><p>{error}</p><button type="button" className="sh-btn ghost" onClick={() => setAttempt(value => value + 1)}>Try again</button></div>}

        <section className="eo-facts" aria-label="Event details" aria-busy={loading}>
          {loading ? ['Organizer', 'Schedule', 'Location'].map(label => (
            <article className="eo-fact eo-fact--loading" key={label}><span className="eo-fact-label">{label}</span><span className="eo-placeholder" /><span className="eo-placeholder eo-placeholder--short" /></article>
          )) : <>
            <article className="eo-fact"><span className="eo-fact-label"><UserRound size={16} /> Organizer</span><strong>{event?.userName || 'Not assigned'}</strong>{event?.email && <span className="eo-fact-secondary">{event.email}</span>}</article>
            <article className="eo-fact"><span className="eo-fact-label"><CalendarDays size={16} /> Schedule</span><strong>{formatDate(event?.eventStartDate)}</strong><span className="eo-fact-secondary">to {formatDate(event?.eventEndDate)}</span></article>
            <article className="eo-fact"><span className="eo-fact-label"><MapPin size={16} /> Location</span><strong>{event?.location || 'Venue to be announced'}</strong><span className="eo-fact-secondary">Event venue</span></article>
          </>}
        </section>

        <section className="eo-workspace" aria-labelledby="eo-manage-title">
          <div className="eo-section-heading"><h3 id="eo-manage-title">Manage event</h3><p>Teams, competition, and event activity.</p></div>
          <div className="eo-actions">
            {actions.map(({ title, Icon, description, link, path, count, disabled }) => (
              <button type="button" key={title} className="eo-action" onClick={() => navigate(base + path)} disabled={disabled}>
                <span className="eo-action-icon" aria-hidden="true"><Icon size={25} strokeWidth={1.6} /></span>
                <span className="eo-action-copy"><span className="eo-action-title">{title}{count !== undefined && count !== null && <span className="eo-action-count" aria-label={`${count} participating teams`}>{count}</span>}</span><span className="eo-action-description">{description}</span><span className="eo-action-link">{disabled ? 'Teams required' : link}{!disabled && <ArrowRight size={14} aria-hidden="true" />}</span></span>
                <ArrowUpRight className="eo-action-arrow" size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

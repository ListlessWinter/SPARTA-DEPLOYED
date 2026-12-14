import { ArrowUpRight, CalendarDays, MapPin, Trophy } from 'lucide-react';
import '../styles/EventCards.css';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Shanghai' });
function dateLabel(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : 'Date to be announced';
}

export default function EventCards({ events, onOpen, loading = false, emptyMessage = 'No events found.' }) {
  if (loading) return <div className="ec-grid" aria-label="Loading events" aria-busy="true">{[0, 1].map(key => <div className="ec-skeleton" key={key}><span /><span /><span /></div>)}</div>;
  if (!events.length) return <div className="ec-empty"><Trophy size={30} strokeWidth={1.4} /><p>{emptyMessage}</p></div>;
  return <div className="ec-grid">{events.map(event => {
    const now = Date.now();
    const status = now < new Date(event.eventStartDate).getTime() ? 'Upcoming' : now > new Date(event.eventEndDate).getTime() ? 'Completed' : 'Current event';
    return <button type="button" className="ec-card" key={event._id} style={{ '--event-accent': event.eventColor || '#c9ac62' }} onClick={() => onOpen(event)}>
      <span className="ec-card-heading"><span className="ec-card-icon" aria-hidden="true"><Trophy size={23} strokeWidth={1.5} /></span><span className="ec-title">{event.eventName}</span><span className="ec-status">{status}</span></span>
      <span className="ec-description">{event.description || 'Explore teams, games, and results for this event.'}</span>
      <span className="ec-meta"><span><CalendarDays size={14} aria-hidden="true" />{dateLabel(event.eventStartDate)} – {dateLabel(event.eventEndDate)}</span>{event.location && <span><MapPin size={14} aria-hidden="true" />{event.location}</span>}</span>
      <span className="ec-link">Explore event <ArrowUpRight size={15} aria-hidden="true" /></span>
    </button>;
  })}</div>;
}

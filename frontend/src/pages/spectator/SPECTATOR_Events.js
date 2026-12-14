import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import EventCards from '../../components/EventCards';
import { API_URL } from '../../config';

export default function AllEvent() {
  const navigate = useNavigate();
  const { institution } = useParams();
  const name = decodeURIComponent(institution);
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    document.title = `SPARTA | ${name} Events`;
    let active = true;
    setLoading(true);
    fetch(`${API_URL}/api/events?${new URLSearchParams({ institution: name })}`).then(response => response.json()).then(data => { if (active) setEvents(Array.isArray(data) ? data : []); }).catch(error => console.error('Failed to fetch events:', error)).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [name]);
  const filtered = events.filter(event => event.eventName?.toLowerCase().includes(query.toLowerCase()));
  return <section aria-label="Institution events">
    <div className="spec-toolbar"><label className="spec-search"><Search size={16} /><input type="search" aria-label="Search events" placeholder="Search events…" value={query} onChange={e => setQuery(e.target.value)} /></label><span>{loading ? 'Loading events…' : `${filtered.length} ${filtered.length === 1 ? 'event' : 'events'}`}</span></div>
    <EventCards events={filtered} loading={loading} onOpen={event => navigate(`/spectator/${encodeURIComponent(name)}/${encodeURIComponent(event.eventName)}`)} emptyMessage={query ? 'No events match your search.' : 'No events are available for this institution yet.'} />
  </section>;
}

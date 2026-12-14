import PlayerMainLayout from '../../components/P_MainLayout';
import EventCards from '../../components/EventCards';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { API_URL } from '../../config';

export default function PlayerEvent() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('auth'));
  const institution = user?.institution?.name || user?.institution || '';
  const email = user?.email || '';
  const role = user?.role || '';
  useEffect(() => { document.title = 'SPARTA | Events'; }, []);
  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`${API_URL}/api/active-events?${new URLSearchParams({ institution, email, role })}`)
      .then(response => response.json())
      .then(data => { if (active) setEvents(Array.isArray(data) ? data : []); })
      .catch(error => console.error('Unable to load events:', error))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [institution, email, role]);
  const filteredEvents = events.filter(event => event.eventName?.toLowerCase().includes(searchQuery.toLowerCase()));
  return <PlayerMainLayout>
    <div className="event-list-container">
      <div className="player-event-toolbar"><label htmlFor="player-event-search">Find your event</label><input id="player-event-search" type="search" placeholder="Search events…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} /><span>{loading ? 'Loading events…' : `${filteredEvents.length} ${filteredEvents.length === 1 ? 'event' : 'events'}`}</span></div>
      <EventCards events={filteredEvents} loading={loading} onOpen={event => navigate(`/event/${encodeURIComponent(event.eventName)}`)} emptyMessage={searchQuery ? 'No events match your search.' : 'No active events are available in your institution yet.'} />
    </div>
  </PlayerMainLayout>;
}

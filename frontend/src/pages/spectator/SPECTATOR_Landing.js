import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Landmark, Search } from 'lucide-react';
import { API_URL } from '../../config';

export default function LandingPage() {
  const [institutions, setInstitutions] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'SPARTA | Spectator';
    let active = true;
    fetch(`${API_URL}/api/institutions`).then(response => response.json()).then(data => { if (active) setInstitutions(Array.isArray(data) ? data : []); }).catch(error => console.error('Failed to fetch institutions:', error)).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const visible = institutions.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  return <section className="spec-institutions" aria-label="Institutions">
    <div className="spec-toolbar"><label className="spec-search"><Search size={16} /><input type="search" aria-label="Search institutions" placeholder="Search institutions…" value={query} onChange={e => setQuery(e.target.value)} /></label><span>{loading ? 'Loading institutions…' : `${visible.length} ${visible.length === 1 ? 'institution' : 'institutions'}`}</span></div>
    {loading ? <div className="ec-skeleton" aria-label="Loading institutions"><span /><span /></div> : visible.length ? <div className="spec-institution-grid">{visible.map(institution => <button type="button" key={institution._id} className="spec-institution-card" onClick={() => navigate(`/spectator/${encodeURIComponent(institution.name)}`)}><span className="spec-institution-icon"><Landmark size={26} strokeWidth={1.5} /></span><span className="spec-institution-copy"><strong>{institution.name}</strong><span>Events, teams, and live results</span><small>Explore events <ArrowUpRight size={14} /></small></span></button>)}</div> : <div className="ec-empty"><Landmark size={28} /><p>No institutions match your search.</p></div>}
  </section>;
}

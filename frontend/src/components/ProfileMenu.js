import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, UserPen, X } from 'lucide-react';
import { API_URL } from '../config';

const logo = '/assets/SPARTA_Logo.svg';
const roles = { admin: 'Administrator', player: 'Player', 'co-organizer': 'Co-organizer', 'sub-organizer': 'Sub-organizer' };

export default function ProfileMenu() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('auth')) || {});
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.playerName || '');
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [position, setPosition] = useState({});
  const trigger = useRef(null);
  const menu = useRef(null);
  const dialog = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!photo) { setPreview(null); return undefined; }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  useEffect(() => {
    if (!open) return undefined;
    menu.current?.querySelector('button')?.focus();
    const closeOutside = e => {
      if (!trigger.current?.contains(e.target) && !menu.current?.contains(e.target)) setOpen(false);
    };
    const closeOnEscape = e => {
      if (e.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    };
    const close = () => setOpen(false);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', close, true);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [open]);

  useEffect(() => {
    if (!editing) return undefined;
    const returnFocus = trigger.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector('input[type="text"]')?.focus();
    const onKey = e => {
      if (e.key === 'Escape') setEditing(false);
      if (e.key === 'Tab') {
        const fields = [...dialog.current.querySelectorAll('button:not(:disabled), input:not([hidden]):not(:disabled), select, textarea, [tabindex="0"]')];
        const first = fields[0], last = fields[fields.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      returnFocus?.focus();
    };
  }, [editing]);

  const toggle = () => {
    const rect = trigger.current.getBoundingClientRect();
    setPosition({ left: Math.max(12, Math.min(rect.right - 224, window.innerWidth - 236)), top: rect.bottom + 8 });
    // Other profile screens may have refreshed the stored account since mount.
    setUser(JSON.parse(localStorage.getItem('auth')) || {});
    setOpen(value => !value);
  };

  const openEdit = () => {
    setName(user.playerName || '');
    setPhoto(null);
    setError('');
    setOpen(false);
    setEditing(true);
  };

  const save = async e => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError('');
    try {
      const data = new FormData();
      data.append('playerName', name);
      if (photo) data.append('profilePic', photo);
      const response = await fetch(`${API_URL}/api/players/users/${user._id || user.id}`, { method: 'PUT', body: data });
      const updated = await response.json();
      if (!response.ok) throw new Error(updated.message || 'Could not save your profile. Please try again.');
      const next = { ...user, ...updated };
      localStorage.setItem('auth', JSON.stringify(next));
      setUser(next);
      setEditing(false);
    } catch (err) {
      setError(err.message || 'Could not save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sh-user sh-topbar-profile">
      <button ref={trigger} type="button" className="sh-user-btn" onClick={toggle} onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) toggle(); } }} aria-label={`Account menu for ${user.playerName || user.email?.split('@')[0] || 'User'}`} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? `${id}-menu` : undefined}>
        <img src={user.profilePic || logo} alt="" className="sh-avatar" />
        <span className="sh-user-meta"><span className="sh-user-name">{user.playerName || user.email?.split('@')[0] || 'User'}</span><span className="sh-user-role">{roles[user.role] || user.role}</span></span>
        <ChevronDown size={14} className={`sh-chevron ${open ? 'open' : ''}`} />
      </button>
      {open && createPortal(
        <div className="sh-profile-layer"><div ref={menu} id={`${id}-menu`} className="sh-menu sh-account-menu" style={position} role="menu" aria-label="Account">
          <span className="sh-menu-caption">Your account</span>
          <button type="button" className="sh-menu-item" role="menuitem" onClick={openEdit}><UserPen size={17} /> Edit profile</button>
        </div></div>, document.body
      )}
      {editing && createPortal(
        <div className="sh-profile-layer"><div className="sh-modal-overlay" onClick={() => setEditing(false)}>
          <div ref={dialog} className="sh-modal" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} onClick={e => e.stopPropagation()}>
            <div className="sh-dialog-heading"><div><span className="sh-menu-caption">Your account</span><h3 id={`${id}-title`}>Edit profile</h3></div><button type="button" className="sh-dialog-close" aria-label="Close profile editor" onClick={() => setEditing(false)}><X size={20} /></button></div>
            <form onSubmit={save} className="sh-form">
              <div className="sh-photo-row"><img src={preview || user.profilePic || logo} alt="Profile preview" className="sh-photo" /><label className="sh-btn ghost sh-photo-upload">Choose photo<input type="file" accept="image/*" aria-label="Choose profile photo" onChange={e => setPhoto(e.target.files?.[0] || null)} /></label></div>
              <label className="sh-field"><span>Nickname</span><input type="text" placeholder="Enter nickname" value={name} onChange={e => setName(e.target.value)} /></label>
              <dl className="sh-readonly"><div><dt>Email</dt><dd>{user.email || 'N/A'}</dd></div><div><dt>Institution</dt><dd>{user.institution?.name || user.institution || 'N/A'}</dd></div></dl>
              {error && <p className="sh-profile-error" role="alert">{error}</p>}
              <div className="sh-form-actions"><button type="button" className="sh-btn ghost" onClick={() => setEditing(false)}>Cancel</button><button type="submit" className="sh-btn primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
            </form>
          </div>
        </div></div>, document.body
      )}
    </div>
  );
}

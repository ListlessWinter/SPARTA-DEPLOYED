import { useLocation } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import { getPagePresentation } from './PageHeading';
import ProfileMenu from './ProfileMenu';
import '../styles/Header.css';
import '../styles/AppShell.css';

export default function Header() {
  const { pathname } = useLocation();
  const { title } = getPagePresentation(pathname);
  const today = new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Shanghai', weekday: 'short', month: 'short', day: 'numeric' });
  return (
    <header className="sh-topbar">
      <div className="sh-topbar-surface" aria-hidden="true" />
      <div className="sh-ivy" aria-hidden="true" />
      <div className="sh-topbar-title"><h1>{title}</h1><span className="sh-date"><CalendarDays size={14} /> {today}</span></div>
      <ProfileMenu />
    </header>
  );
}

import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Meander } from "./SpartanDecor";
import "../styles/AppShell.css";
const spartaLogo = "/assets/SPARTA_Logo.svg";

// Shared navigation for the admin and player layouts.
// items: [{ to, label, icon: Component, match: (pathname) => boolean }]
export default function Sidebar({ items }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    navigate('/', { state: { skipIntro: true } });
  };

  return (
    <nav className="sh-sidebar" aria-label="Main">
      <Link to={items[0].to} className="sh-logo" aria-label="SPARTA home">
        <img src={spartaLogo} alt="" />
        <span>SPARTA</span>
      </Link>

      <div className="sh-scroll">
        <div className="sh-scroll-paper">
          <Meander className="sh-meander" height={14} />
          <ul className="sh-nav">
            {items.map(({ to, label, icon: Icon, match }) => {
              const active = match ? match(pathname) : pathname === to;
              return (
                <li key={label}>
                  <Link to={to} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
                    <Icon size={19} strokeWidth={2} />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
            <li className="sh-nav-logout">
              <button type="button" className="sh-logout" onClick={handleLogout}>
                <LogOut size={19} strokeWidth={2} />
                <span>Log out</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

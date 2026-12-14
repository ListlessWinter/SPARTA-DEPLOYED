import React from 'react';
import { useLocation } from 'react-router-dom';
import PlayerSideMenu from './P_SideMenu';
import Header from './Header';
import Breadcrumbs from './Breadcrumbs';
import PageHeading, { getPagePresentation } from './PageHeading';
import usePageEntrance from '../hooks/usePageEntrance';
import '../styles/MainLayout.css';
import '../styles/AppShell.css';

// dark: opt-in dark content area for pages that have been redesigned
const PlayerMainLayout = ({ children, dark = false, className = '' }) => {
  const { pathname } = useLocation();
  const contentRef = usePageEntrance(pathname);
  return (
    <div className={`sh sh--player ${dark ? 'sh--dark' : ''} ${className}`}>
      <PlayerSideMenu />
      <Header />
      <main className="sh-main">
        <Breadcrumbs />
        <div ref={contentRef} className="sh-page-content" key={pathname} data-page-kind={getPagePresentation(pathname).kind}>
          <PageHeading />
          {children}
        </div>
      </main>
    </div>
  );
};

export default PlayerMainLayout;

import { useLayoutEffect } from 'react';
import { Routes, useLocation } from 'react-router-dom';
import '../styles/RouteTransitions.css';

export default function AnimatedRoutes({ children }) {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="route-transition route-transition--idle" data-route-path={location.pathname}>
      <Routes>{children}</Routes>
    </div>
  );
}

import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useHideOnScroll } from '../hooks/useHideOnScroll';
import { Button } from './Button';
import { displayNameOf, initialsOf } from '../lib/utils';

export function Nav() {
  const { user, logout } = useAuth();
  const hidden = useHideOnScroll();

  return (
    <header className={`nav ${hidden ? 'nav--hidden' : ''}`}>
      <Link to="/" className="nav__brand">ER Archive</Link>
      <nav className="nav__links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/library">Library</NavLink>
        <NavLink to="/archive">Archive</NavLink>
      </nav>
      <div className="nav__user">
        {user && (
          <>
            <span className="nav__avatar" title={displayNameOf(user)}>
              {initialsOf(user)}
            </span>
            <Button variant="ghost" size="sm" onClick={logout}>Sign out</Button>
          </>
        )}
      </div>
    </header>
  );
}

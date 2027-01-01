import { NavLink } from 'react-router-dom';
import { pages, socials } from '../data/content';

function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <NavLink to="/" className="brand">Elias Thomas</NavLink>
        <nav aria-label="Main">
          {pages.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
        <div className="socials">
          {socials.map(({ href, src, alt }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"><img src={src} alt={alt} /></a>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;

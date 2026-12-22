import { NavLink } from "react-router";

type HeaderProps = {
  antalFavoriter: number;
};

export default function Header({ antalFavoriter }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>Prylbanken</h1>
        <p className="header__slogan">Låna prylar av dina grannar</p>
      </div>
      <nav aria-label="Huvudmeny">
        <NavLink to="/" end>Start</NavLink>
        <NavLink to="/om-oss">Om oss</NavLink>
      </nav>
      <p className="header__favoriter" aria-live="polite">
        Favoriter: {antalFavoriter}
      </p>
    </header>
  );
}

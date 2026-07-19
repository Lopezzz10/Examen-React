import "./Navbar.css";

function Navbar({ totalJugadores }) {
  return (
    <header className="navbar">
      <span className="navbar__name">Catálogo de Jugadores</span>
      <span className="navbar__counter">Total: {totalJugadores}</span>
    </header>
  );
}

export default Navbar;
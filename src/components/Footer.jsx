import "./Footer.css";

function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>Catálogo de Jugadores · José López · Proyecto académico {anio}</p>
    </footer>
  );
}

export default Footer;
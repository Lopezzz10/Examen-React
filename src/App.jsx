import { useCallback, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import JugadorList from "./components/JugadorList.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [totalJugadores, setTotalJugadores] = useState(0);

  const handleTotalChange = useCallback((cantidad) => {
    setTotalJugadores(cantidad);
  }, []);

  return (
    <>
      <Navbar totalJugadores={totalJugadores} />
      <main className="app-main">
        <Header />
        <JugadorList onTotalChange={handleTotalChange} />
      </main>
      <Footer />
    </>
  );
}

export default App;
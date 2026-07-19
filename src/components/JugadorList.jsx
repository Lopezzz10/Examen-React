import { useEffect, useState } from "react";
import JugadorCard from "./JugadorCard.jsx";
import "./JugadorList.css";

const API_URL = "https://jugadores.up.railway.app/players";

function JugadorList({ onTotalChange }) {
  const [jugadores, setJugadores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarJugadores() {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
          throw new Error(`Error del servidor: ${respuesta.status}`);
        }

        const json = await respuesta.json();
        const data = Array.isArray(json?.data) ? json.data : [];

        if (activo) {
          setJugadores(data);
          onTotalChange(data.length);
        }
      } catch (err) {
        if (activo) {
          setError("No se pudo cargar la información de los jugadores.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarJugadores();

    return () => {
      activo = false;
    };
  }, [onTotalChange]);

  if (cargando) {
    return <p className="jugador-list__mensaje">Cargando jugadores...</p>;
  }

  if (error) {
    return <p className="jugador-list__mensaje jugador-list__mensaje--error">{error}</p>;
  }

  if (jugadores.length === 0) {
    return <p className="jugador-list__mensaje">No hay jugadores para mostrar.</p>;
  }

  return (
    <div className="jugador-list">
      {jugadores.map((jugador) => (
        <JugadorCard key={jugador.id} jugador={jugador} />
      ))}
    </div>
  );
}

export default JugadorList;
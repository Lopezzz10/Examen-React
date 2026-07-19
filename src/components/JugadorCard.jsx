import { useState } from "react";
import "./JugadorCard.css";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#ddd"/>
      <circle cx="100" cy="78" r="34" fill="#bbb"/>
      <path d="M40 176c8-38 40-56 60-56s52 18 60 56z" fill="#bbb"/>
    </svg>
  `);

function calcularEdad(birthDate) {
  if (!birthDate) return null;
  const nacimiento = new Date(birthDate);
  if (Number.isNaN(nacimiento.getTime())) return null;
  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

function JugadorCard({ jugador }) {
  const [imgSrc, setImgSrc] = useState(jugador.photoUrl || FALLBACK_IMG);

  const nombre = jugador.name || "Jugador sin nombre";
  const posicion = jugador.position || "Sin posición";
  const club = jugador.currentClub || "Sin club";
  const seleccion = jugador.nationalTeam || "Sin selección";
  const dorsal = jugador.number ?? "-";
  const edad = jugador.age ?? calcularEdad(jugador.birthDate) ?? "-";

  return (
    <article className="jugador-card">
      <img
        className="jugador-card__photo"
        src={imgSrc}
        alt={nombre}
        loading="lazy"
        onError={() => setImgSrc(FALLBACK_IMG)}
      />
      <h3 className="jugador-card__name">{nombre}</h3>
      <p><strong>Selección:</strong> {seleccion}</p>
      <p><strong>Club:</strong> {club}</p>
      <p><strong>Posición:</strong> {posicion}</p>
      <p><strong>Dorsal:</strong> {dorsal}</p>
      <p><strong>Edad:</strong> {edad}</p>
    </article>
  );
}

export default JugadorCard;
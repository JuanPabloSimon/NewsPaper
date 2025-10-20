import { useState, useEffect } from "react";
import ItemCarrusel from "../itemCarrusel/ItemCarrusel";
import filtrarNoticias from "../../utils/noticiasFiltradas";
import "./carrusel.css";
import previo from "../../assets/prev.svg";
import siguiente from "../../assets/next.svg";
import { useEffectEvent } from "react";

function Carrusel({ noticias }) {
  // Noticias
  const noticiasLimitadas = filtrarNoticias(noticias).slice(0, 5);
  // Constantes
  const MAX_INDEX = noticiasLimitadas.length - 1;
  const TIEMPO_REINICIO = 5000;
  const TIEMPO_AVANCE = 7000;

  // Estados
  const [index, setIndex] = useState(0);
  const [frontal, setFrontal] = useState(noticiasLimitadas[0]);
  const [interactuando, setInteractuando] = useState(false);

  // Actualizacion de nopticia frontal
  useEffect(() => {
    if (noticiasLimitadas && noticiasLimitadas.length > index) {
      setFrontal(noticiasLimitadas[index]);
    }
  }, [index, noticiasLimitadas]);

  // Avance automatico carrusel
  useEffect(() => {
    if (interactuando) return;

    const interval = setInterval(() => {
      setIndex((indexPrevio) =>
        indexPrevio === MAX_INDEX ? 0 : indexPrevio + 1
      );
    }, TIEMPO_AVANCE);

    return () => clearInterval(interval); // evita multiples intervalod
  }, [interactuando, MAX_INDEX]);

  // Temporizador de interaccion
  useEffect(() => {
    let timeOut;
    if (interactuando) {
      timeOut = setTimeout(() => {
        setInteractuando(false); // reanuar autoavance
      }, TIEMPO_REINICIO);
    }
    return () => clearInterval(timeOut);
  }, [interactuando]);

  // Marcar input de la noticia frontal
  useEffect(() => {
    document.getElementById(index).checked = true;
  }, [index]);

  // FUNCIONES
  const handleInteraccion = (indexNuevo) => {
    setInteractuando(true);
    setIndex(indexNuevo);
  };

  const handleSiguiete = () => {
    const indexSig = index === MAX_INDEX ? 0 : index + 1;
    handleInteraccion(indexSig);
  };

  const handleAnterior = () => {
    const indexAnt = index === 0 ? MAX_INDEX : index - 1;
    handleInteraccion(indexAnta);
  };

  const handleChange = (e) => {
    const indexNuevo = parseInt(e.target.value);
    handleInteraccion(indexNuevo);
  };

  return (
    <div className="" id="carrusel">
      <button className="botonCarrusel" type="button" onClick={handleAnterior}>
        <img src={previo} style={{ transform: "scale(2)" }} alt="" />
      </button>
      <ItemCarrusel frontal={frontal} />
      <form className="d-flex flex-column p-4">
        <input
          className="my-3"
          onClick={handleChange}
          style={{ transform: "scale(2)" }}
          type="radio"
          value="0"
          name="imagenFrontal"
          id="0"
        />
        <input
          className="my-3"
          onClick={handleChange}
          style={{ transform: "scale(2)" }}
          type="radio"
          value="1"
          name="imagenFrontal"
          id="1"
        />
        <input
          className="my-3"
          onClick={handleChange}
          style={{ transform: "scale(2)" }}
          type="radio"
          value="2"
          name="imagenFrontal"
          id="2"
        />
        <input
          className="my-3"
          onClick={handleChange}
          style={{ transform: "scale(2)" }}
          type="radio"
          value="3"
          name="imagenFrontal"
          id="3"
        />
        <input
          className="my-3"
          onClick={handleChange}
          style={{ transform: "scale(2)" }}
          type="radio"
          value="4"
          name="imagenFrontal"
          id="4"
        />
      </form>
      <button className="botonCarrusel" type="button" onClick={handleSiguiete}>
        <img src={siguiente} style={{ transform: "scale(2)" }} alt="" />
      </button>
    </div>
  );
}

export default Carrusel;

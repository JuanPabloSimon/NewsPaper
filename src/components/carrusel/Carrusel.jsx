import { useState, useEffect } from "react";
import ItemCarrusel from "../itemCarrusel/ItemCarrusel";
import filtrarNoticias from "../../utils/noticiasFiltradas";
import "./carrusel.css";
import previo from "../../assets/prev.svg";
import siguiente from "../../assets/next.svg";
import variables from "../../utils/variablesSlide";
import { motion, AnimatePresence } from "framer-motion";

function Carrusel({ noticias }) {
  // Noticias
  const noticiasLimitadas = filtrarNoticias(noticias).slice(0, 5);
  // Constantes
  const MAX_INDEX = noticiasLimitadas.length - 1;
  const TIEMPO_REINICIO = 5000;
  const TIEMPO_AVANCE = 7000;

  // Estados
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [interactuando, setInteractuando] = useState(false);

  // Avance automatico carrusel
  useEffect(() => {
    if (interactuando) return;

    const interval = setInterval(() => {
      setDirection(1);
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

        setDirection(0);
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
    let newDirection = 0;

    // si retrocede del primero al ultimo
    if (index === 0 && indexNuevo === MAX_INDEX) {
      newDirection = -1;
    }
    // si avanza del ultimo al primero
    else if (index === MAX_INDEX && indexNuevo === 0) {
      newDirection = 1;
    }
    // avance
    else if (indexNuevo > index) {
      newDirection = 1; // la noticia entra desde la derecha
    }
    // retroceso
    else if (indexNuevo < index) {
      newDirection = -1; // la nueva noticia entra desde la izq
    }

    setInteractuando(true);
    setDirection(newDirection);
    setIndex(indexNuevo);
  };

  const handleSiguiete = () => {
    const indexSig = index === MAX_INDEX ? 0 : index + 1;
    handleInteraccion(indexSig);
  };

  const handleAnterior = () => {
    const indexAnt = index === 0 ? MAX_INDEX : index - 1;
    handleInteraccion(indexAnt);
  };

  const handleChange = (e) => {
    const indexNuevo = parseInt(e.target.value);
    handleInteraccion(indexNuevo);
  };

  return (
    <div className="carrusel" id="carrusel-viewport">
      <button
        className="botonCarrusel boton-prev"
        type="button"
        onClick={handleAnterior}
      >
        <img src={previo} style={{ transform: "scale(2)" }} alt="anterior" />
      </button>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variables}
          initial="enter"
          animate="center"
          exit="exit"
          className="carrusel-slide-content"
        >
          <ItemCarrusel frontal={noticiasLimitadas[index]} />
        </motion.div>
      </AnimatePresence>
      <div style={{ display: "flex", height: "100%" }}>
        <form className="d-flex flex-column p-4 carrusel-radio-controls">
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
        <button
          className="botonCarrusel boton-next"
          type="button"
          onClick={handleSiguiete}
        >
          <img src={siguiente} style={{ transform: "scale(2)" }} alt="" />
        </button>
      </div>
    </div>
  );
}

export default Carrusel;

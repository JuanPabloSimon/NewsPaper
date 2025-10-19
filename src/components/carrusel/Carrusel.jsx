import { useState, useEffect } from "react";
import ItemCarrusel from "../itemCarrusel/ItemCarrusel";
import filtrarNoticias from "../../utils/noticiasFiltradas";
import './carrusel.css'
import previo from '../../assets/prev.svg'
import siguiente from '../../assets/next.svg'

function Carrusel({noticias}) {
    const noticiasLimitadas = filtrarNoticias(noticias).slice(0,5);
    
    const MAX_INDEX = noticiasLimitadas.length - 1;
    
    const [index, setIndex] = useState(0)
    const [frontal, setFrontal] = useState(noticiasLimitadas[0]);
    


    useEffect(() => {
        if (noticiasLimitadas && noticiasLimitadas.length > index) {
            setFrontal(noticiasLimitadas [index]);
        }


        // Funcion de actualizacion automatica de carrito comentada hasta implementar stop al presionar un boton
        // setInterval(() => {
        //     if (index === MAX_INDEX) {
        //         setIndex(0);
        //     } else {
        //         setIndex(index + 1);
        //     }
        // }, 7000)
    }, [index, noticias]);

    useEffect(() => {
        document.getElementById(index).checked = true; 
    }, [index])

    const handleSiguiete = () => {
        if (index === MAX_INDEX) {
            setIndex(0);
            return;
        }
        setIndex(index + 1);
    }

    const handleAnterior = () => {
        if (index === 0) {
            setIndex(MAX_INDEX);
            return;
        }
        setIndex(index - 1);
    }

    const handleChange = (e) => {
        setIndex(parseInt(e.target.value));
    }

    return (
        <div className="" id="carrusel">
            <button className="botonCarrusel" type="button" onClick={handleAnterior}><img src={previo} style={{'transform': 'scale(2)'}} alt="" /></button>
            <ItemCarrusel frontal={frontal} />
            <form className="d-flex flex-column p-4">
                <input className="my-3" onClick={handleChange} style={{'transform': 'scale(2)'}} type="radio" value='0' name="imagenFrontal" id="0" />
                <input className="my-3" onClick={handleChange} style={{'transform': 'scale(2)'}} type="radio" value='1' name="imagenFrontal" id="1" />
                <input className="my-3" onClick={handleChange} style={{'transform': 'scale(2)'}} type="radio" value='2' name="imagenFrontal" id="2" />
                <input className="my-3" onClick={handleChange} style={{'transform': 'scale(2)'}} type="radio" value='3' name="imagenFrontal" id="3" />
                <input className="my-3" onClick={handleChange} style={{'transform': 'scale(2)'}} type="radio" value='4' name="imagenFrontal" id="4" />
            </form>
            <button  className="botonCarrusel" type="button" onClick={handleSiguiete}><img src={siguiente} style={{'transform': 'scale(2)'}} alt="" /></button>
        </div>
    )
}

export default Carrusel;
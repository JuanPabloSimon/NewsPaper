import { useState, useEffect } from "react";
import ItemCarrusel from "../itemCarrusel/ItemCarrusel";


function Carrusel({noticias}) {
    const noticiasLimitadas = noticias.slice(0, 5);
    
    const MAX_INDEX = noticiasLimitadas.length - 1;
    
    const [index, setIndex] = useState(0)
    const [frontal, setFrontal] = useState(noticiasLimitadas[0]);
    


    useEffect(() => {
        if (noticias && noticias.length > index) {
            setFrontal(noticias[index]);
        }
    }, [index, noticias]);

    const handleSiguiete = () => {
        if (index === MAX_INDEX) {
            setIndex(0);
            return;
        }
        setIndex(index + 1);
        console.log(index);
        
    }

    const handleAnterior = () => {
        if (index === 0) {
            setIndex(MAX_INDEX);
            return;
        }
        setIndex(index - 1);
    }

    return (
        <div className="d-flex align-items-center">
            <button className='btn btn-dark mx-3' type="button" onClick={handleAnterior}>anterior</button>
            <ItemCarrusel frontal={frontal} />
            <form className="d-flex flex-column">
                <input className="my-3" style={{'transform': 'scale(2)'}} type="checkbox" name="0" id="" />
                <input className="my-3" style={{'transform': 'scale(2)'}} type="checkbox" name="1" id="" />
                <input className="my-3" style={{'transform': 'scale(2)'}} type="checkbox" name="2" id="" />
                <input className="my-3" style={{'transform': 'scale(2)'}} type="checkbox" name="3" id="" />
                <input className="my-3" style={{'transform': 'scale(2)'}} type="checkbox" name="4" id="" />
            </form>
            <button className='btn btn-dark mx-3' type="button" onClick={handleSiguiete}>siguiente</button>
        </div>
    )
}

export default Carrusel;


const VARIABLE = {
    // Estado inicial de la noticia entrante (se basa en 'direction')
    enter: (direction) => ({
        // Si direction es 1 (avanzar), entra desde la derecha (+1000px)
        // Si direction es -1 (retroceder), entra desde la izquierda (-1000px)
        x: direction > 0 ? 1000 : -1000, 
        opacity: 0,
    }),
    
    // Estado central (la noticia está totalmente visible)
    center: {
        zIndex: 1, // Asegura que la noticia visible esté por encima
        x: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 30,
        }
    },
    
    // Estado de salida de la noticia saliente
    exit: (direction) => ({
        zIndex: 0,
        // Si direction es 1 (avanzar), la noticia sale por la izquierda (-1000px)
        // Si direction es -1 (retroceder), la noticia sale por la derecha (+1000px)
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
        transition: {
            duration: 0.5
        }
    })
}

export default VARIABLE;
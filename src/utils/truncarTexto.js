
const truncarTexto = (texto) => {
    let primeraFrase;
    if (!texto) return '';
    const total = texto.split(" ").length;
    if (total < 20) {
        return texto.trim() + '.';
    } else if (total > 100) {
        primeraFrase = texto.split(" ").slice(0, 30).join(" "); 
    } else {
        primeraFrase = texto.split(" ").slice(0, total / 2).join(" "); 
    }

    if (primeraFrase && primeraFrase.length < texto.length)
        return primeraFrase.trim() + "...";

    return texto.trim() + '.';

} 

export default truncarTexto;
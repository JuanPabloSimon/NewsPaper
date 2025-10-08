
const truncarTexto = (texto) => {
    if (!texto) return '';

    const primeraFrase = texto.split(".")[0]

    if (primeraFrase && primeraFrase.length < texto.length)
        return primeraFrase.trim() + "...";

    return texto.trim();

} 

export default truncarTexto;
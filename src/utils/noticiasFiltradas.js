

const filtrarNoticias = (noticias)  => {

    const noticiasFiltradas = noticias.reduce((acumulador, actual) => {
        const titulo = actual.title.toLowerCase().trim();
        
        if (!acumulador.find(item => item.title.toLowerCase().trim() === titulo)) {
            acumulador.push(actual);
        }
        return acumulador;
    }, [])

    const noticiasConImagen = noticiasFiltradas.filter(el => el.image_url != null);

    return noticiasConImagen;
}

export default filtrarNoticias;
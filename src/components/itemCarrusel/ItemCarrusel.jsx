
import truncarTexto from '../../utils/truncarTexto';

function ItemCarrusel({frontal}) {

    

    return (
        <div className="row gx-4 gx-lg-5 my-5" style={{'textAlign': 'left'}} >
            <div className="col-lg-7 w-auto"><img className="img-fluid rounded mb-4 mb-lg-0" style={{'maxWidth': '400px'}} src={frontal.image_url} alt="imageNoticia" /></div>
            <div className="col-lg-5 d-flex flex-column justify-content-start" style={{'marginBottom': '2em'}}>
                <h3 className="font-weight-light">{frontal.title}</h3>
                <p>{truncarTexto(frontal.description)}</p>
                <a className="btn btn-dark mt-3 w-25" href={frontal.link} target='blank'>Ver Mas</a>
            </div>
        </div>
    )
}

export default ItemCarrusel;
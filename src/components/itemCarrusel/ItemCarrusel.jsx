
import truncarTexto from '../../utils/truncarTexto';

function ItemCarrusel({frontal}) {



    return (
        <div className="d-flex gx-4 gx-lg-5 m-4" style={{'textAlign': 'left', 'width': '70%'}} >
            <div className="m-2 p-1" style={{'width': '400px'}}><img className="img-fluid rounded mb-4 mb-lg-0" style={{'maxWidth': '280px', 'maxHeight': '280px', 'minWidth': "250px"}} src={frontal.image_url} alt="imageNoticia" /></div>
            <div className="d-flex flex-column justify-content-start" style={{'marginBottom': '2em'}}>
                <h3 className="font-weight-light">{frontal.title}</h3>
                <p>{truncarTexto(frontal.description)}</p>
                <a className="btn btn-dark mt-3 w-25" href={frontal.link} target='blank'>Ver Mas</a>
            </div>
        </div>
    )
}

export default ItemCarrusel;
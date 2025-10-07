import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true)

  useEffect(() => {

    const getNoticias = async () => {
      try {
        const response = await fetch(`https://newsdata.io/api/1/latest?apikey=pub_e0d5073573e440d795629da711fe2eb2&language=es`) 
        const json = await response.json();
        const resultados = json.results;
        setNoticias(resultados);
      } catch (error) {
        console.log("Error fetching las noticias");
      } finally {
        setTimeout(() => {
          setCargando(false);
        }, 1000) 
      }
    }

    getNoticias()
    
  },[])

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container px-5">
              <a className="navbar-brand" href="#!">Start Bootstrap</a>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                  <li className="nav-item"><a className="nav-link active" aria-current="page" href="#!">Home</a></li>
                  <li className="nav-item"><a className="nav-link" href="#!">About</a></li>
                  <li className="nav-item"><a className="nav-link" href="#!">Contact</a></li>
                  <li className="nav-item"><a className="nav-link" href="#!">Services</a></li>
                </ul>
              </div>
          </div>
        </nav>
        {
          cargando ? 
          <div className="spinner-grow" role="status">
          </div>
          :  
          <div className="row gx-4 gx-lg-5 align-items-center my-5">
          <div className="col-lg-7"><img className="img-fluid rounded mb-4 mb-lg-0" style={{'max-width': '500px'}} src={noticias[0].image_url} alt="imageNoticia" /></div>
          <div className="col-lg-5">
              <h1 className="font-weight-light">{noticias[0].title}</h1>
              <a className="btn btn-primary mt-3" href="#!">Ver Mas</a>
          </div>
        </div>
        }
        <hr></hr>

       
    </>
  )
}

export default App

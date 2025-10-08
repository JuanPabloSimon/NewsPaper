import { useEffect, useState } from 'react'
import './App.css'
import truncarTexto from './utils/truncarTexto';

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

  useEffect(() => {
    console.log(noticias);
  }, [noticias])

  return (
    <>
      <div className='container navbar-dark bg-dark p-1'>
        <header className='d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom'>
          <div className='col-md-3 mb-2 mb-md-0'>
            <a className="navbar-brand" href="#!">News Paper</a>
          </div>
          <ul className='nav col-12 col-md-auto mb-2 justify-content-center mb-md-0'>
            <li>
              <a href="#!" className='nav-link px-2 link-secondary'>Home</a>
            </li>
            <li>
              <a href="#!" className='nav-link px-2'>Features</a>
            </li>
            <li>
              <a href="#!" className='nav-link px-2'>Pricing</a>
            </li>
            <li>
              <a href="#!" className='nav-link px-2'>About</a>
            </li>
          </ul>
          <div className='col-md-3 text-end'>
            <button type='button' className='btn btn-outline-primary me-2'>Login</button>
            <button type='button' className='btn btn-primary'>Sign-up</button>
          </div>
        </header>
      </div> 
        {
          cargando ? 
          <div className="spinner-grow" role="status">
          </div>
          :  
          <div className="row gx-4 gx-lg-5 align-items-center my-5">
          <div className="col-lg-7"><img className="img-fluid rounded mb-4 mb-lg-0" style={{'maxWidth': '500px'}} src={noticias[0].image_url} alt="imageNoticia" /></div>
          <div className="col-lg-5">
              <h1 className="font-weight-light">{noticias[0].title}</h1>
              <p>{truncarTexto(noticias[0].description)}</p>
              <a className="btn btn-primary mt-3" href={noticias[0].link} target='blank'>Ver Mas</a>
          </div>
        </div>
        }
        <hr></hr>

       
    </>
  )
}

export default App

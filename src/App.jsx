import { useEffect, useState } from 'react'
import './App.css'
import ItemCarrusel from './components/itemCarrusel/ItemCarrusel';
import Carrusel from './components/carrusel/Carrusel';


function App() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [noticiaPrinc, setNoticiaPrinc] = useState();
  useEffect(() => { 

    const getNoticias = async () => {
      try {
        const response = await fetch(`https://newsdata.io/api/1/latest?apikey=pub_e0d5073573e440d795629da711fe2eb2&language=es`) 
        const json = await response.json();
        const resultados = json.results;
        setNoticias(resultados);
        setNoticiaPrinc(noticias[0])
      } catch (error) {
        console.log("Error fetching las noticias");
      } finally {
        setTimeout(() => {
          setCargando(false);
        }, 1000) 
      }
    }

    // setInterval(() => {
    //   getNoticias()
    // }, 3000)
    
    getNoticias();

  },[])

  useEffect(() => {
    console.log(noticias);
  }, [noticias])

  return (
    <>
      <div className='container navbar-dark bg-dark p-1'>
        <header className='d-flex flex-wrap align-items-center justify-content-center justify-content-md-between p-3 mb-4 border-bottom'>
          <div className='col-md-3 mb-2 mb-md-0'>
            <a className="navbar-brand" href="#!" style={{'fontSize':'2em', 'fontWeight': 'bolder'}}>News Paper</a>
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
      <div className='mx-auto' style={{'width': '90%', 'textAlign': 'center'}}>
        {
          cargando ? 
          <div className="spinner-grow" style={{'marginTop': '1em'}} role="status">
          </div>
          :  
          <>
          <ItemCarrusel frontal={noticias[0]}/>
            <hr />
          </>
        }
      </div>
      <div className='mx-auto' style={{'width': '90%'}}>
        {
          cargando ? 
          <div className="spinner-grow" style={{'marginTop': '1em'}} role="status">
          </div>
          :  
          <Carrusel noticias={noticias}/>
        }
      </div>
       
    </>
  )
}

export default App

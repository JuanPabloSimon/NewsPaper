import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [news, setNews] = useState([]);

  useEffect(() => {

    const getNoticias = async () => {
      try {
        const response = await fetch(`https://newsdata.io/api/1/latest?apikey=pub_e0d5073573e440d795629da711fe2eb2&language=es`) 
        const json = await response.json();
        const resultados = json.results;
        setNews(resultados);
      } catch (error) {
        console.log("Error fetching las noticias");
      }
    }

    getNoticias()
    
  },[])

  useEffect(() => {
    console.log(news)
  })

  return (
    <>
      {
        news?.map((el) => (
          <div>
            <h1>{el.title}</h1>
            <p>{el.description}</p>

            <p>prueba</p>
          </div>
        ))
      }
    </>
  )
}

export default App

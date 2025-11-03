import { useEffect, useState } from "react";
import "./App.css";
import Carrusel from "./components/carrusel/Carrusel";
import Header from "./components/header/Header";
import DashBoard from "./components/dashboard/DashBoard";

function App() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const getNoticias = async () => {
      try {
        const response = await fetch(
          `https://newsdata.io/api/1/latest?apikey=pub_e0d5073573e440d795629da711fe2eb2&language=es`
        );
        const json = await response.json();
        const resultados = json.results;
        setNoticias(resultados);
      } catch (error) {
        console.log("Error fetching las noticias");
      } finally {
        setTimeout(() => {
          setCargando(false);
        }, 1000);
      }
    };

    getNoticias();
  }, []);

  useEffect(() => {
    console.log(noticias);
  }, [noticias]);

  return (
    <div id="main">
      <Header />
      <div className="mx-auto" style={{ textAlign: "center" }}>
        {cargando ? (
          <div
            className="spinner-grow"
            style={{ marginTop: "1em" }}
            role="status"
          ></div>
        ) : (
          <Carrusel noticias={noticias} />
        )}
      </div>
      <DashBoard noticias={noticias} />
    </div>
  );
}

export default App;

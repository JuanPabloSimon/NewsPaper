import filtrarNoticias from "../../utils/noticiasFiltradas";
import "./dashboard.css";
function DashBoard({ noticias }) {
  const noticiasLimitadas = noticias;

  console.log(noticiasLimitadas);

  return (
    <div id="contenedorNoticias">
      {noticiasLimitadas?.map((el) => (
        <div class="card" style={{ width: "15rem" }}>
          <img src={el.image_url} class="card-img-top" alt="..." />
          <div class="card-body">
            <b class="card-title">{el.title}</b>
            <a href={el.link} target="blank" class="btn btn-warning">
              Ver mas
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashBoard;

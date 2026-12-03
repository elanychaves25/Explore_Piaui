
function Cabecalho() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark menu-principal">
      <div className="container">

        <a className="navbar-brand logo" href="#inicio">
          🌵 Explore <span>Piauí</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav ms-auto gap-lg-3">

            <li className="nav-item">
              <a className="nav-link" href="#inicio">Início</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#destinos">Destinos</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#litoral">Litoral</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#cultura">Cultura</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#gastronomia">Gastronomia</a>
            </li>

          </ul>

          <a href="#destinos" className="btn btn-warning fw-bold">
            Explorar
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Cabecalho;

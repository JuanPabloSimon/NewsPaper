function Header() {
  return (
    <div
      className="navbar-dark p-1"
      style={{ backgroundColor: "#313131", textAlign: "center" }}
      data-bs-theme="light"
    >
      <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between p-3 mb-4 border-bottom">
        <div className="col-md-3 mb-2 mb-md-0">
          <a
            className="navbar-brand"
            href="#!"
            style={{ fontSize: "2em", fontWeight: "bolder", color: "white" }}
          >
            News Paper
          </a>
        </div>
        <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
          <li>
            <a href="#!" className="nav-link px-2 link-warning">
              Home
            </a>
          </li>
          <li>
            <a href="#!" className="nav-link px-2 link-warning">
              Features
            </a>
          </li>
          <li>
            <a href="#!" className="nav-link px-2 link-warning">
              Pricing
            </a>
          </li>
          <li>
            <a href="#!" className="nav-link px-2 link-warning">
              About
            </a>
          </li>
        </ul>
        <div className="col-md-3 text-end">
          <button type="button" className="btn btn-outline-warning me-2">
            Login
          </button>
          <button type="button" className="btn btn-warning">
            Sign-up
          </button>
        </div>
      </header>
    </div>
  );
}

export default Header;

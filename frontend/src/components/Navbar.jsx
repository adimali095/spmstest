import { Link } from "react-router-dom"
export default function Navbar() {
    return(
    <nav className="navbar navbar-expand-lg bg-body-tertiary custom-navbar">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Progress Monitor
        </Link>
        <div>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to='/about'>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to='/contactUs'>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        </div>
      </div>
    </nav>
    )
  }
  
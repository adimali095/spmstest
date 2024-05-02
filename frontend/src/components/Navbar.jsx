import { Link } from "react-router-dom"
export default function Navbar() {
    return(
    <nav className="navbar navbar-expand-lg" style={{backgroundColor: "#215681", color: 'white'}}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/" style={{color: 'white'}}>
          Progress Monitor
        </Link>
        <div>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{color: 'white'}}>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to='/about' style={{color: 'white'}}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to='/contactUs' style={{color: 'white'}}>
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
  
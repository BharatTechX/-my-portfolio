import React from "react";
import {Link} from"react-router-dom"

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark  sticky-top" style={{backgroundColor:"blue",padding:"30px"}}>
      <div className="container">
        <a className="navbar-brand" href="#" style={{fontSize:"30px",fontWeight:"bold"}}>BHARAT</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse fs-5 fw-bold" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link active" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link active" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/project">Project</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;

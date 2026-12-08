import React from 'react'
import PropTypes from 'prop-types'
export default function Navbar(props) {
    // let title = props.title || "TextUtills"; it 
  return (
    <div>
       <nav className="navbar md:navbar-expand bg-1">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            {props.title}
          </a>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
          >
            <div className="drawer-body mb-2 md:mb-0">
              <ul className="nav navbar-nav me-auto">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                 {props.abouttext} {/* Displays the about text passed as a prop */}
                  </a>
                </li>
              </ul>
             <form className="d-flex" role="search">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
              <button className="btn-outline theme-success" type="submit">Search</button>
             </form>
            </div>
          </dialog>
        </div>
      </nav>
    </div>
  )
}
Navbar.propTypes = {
    title: PropTypes.string.isRequired,
    abouttext: PropTypes.string.isRequired
}
import React from "react";
import "./navbar.css";
// import mylogo from "../../assets/g-png.png";

function Navbar({ children}) {
  return (
    <nav id="navbar" className="navbar">
      <div className="navbar-left">
        <a href="/">
          <h2>Ganesh Anarse</h2>
        </a>
      </div>
      <div className="navbar-right">
        <ul>
          <li>
            <a href="/home">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/experience">Experience</a>
          </li>
          <li>
            <a href="/skills">Skills</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
          <li>
            {children}
          </li>
        </ul>
      </div>
    </nav>
  );
}


export default Navbar;
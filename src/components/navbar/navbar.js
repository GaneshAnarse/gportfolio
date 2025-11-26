import React from "react";
import "./navbar.css";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
// import mylogo from "../../assets/g-png.png";

// function Navbar({ children }) {
//   return (
//     <nav id="navbar" className="navbar navbar-expand-lg">
//       <div className="navbar-left">
//         <a href="/">
//           <h2>Ganesh Anarse</h2>
//         </a>
//       </div>
//       <div className="navbar-right">
//         <ul>
//           <li>
//             <a href="/home">Home</a>
//           </li>
//           <li>
//             <a href="/about">About</a>
//           </li>
//           <li>
//             <a href="/experience">Experience</a>
//           </li>
//           <li>
//             <a href="/skills">Skills</a>
//           </li>
//           <li>
//             <a href="/contact">Contact</a>
//           </li>
//           <li>
//             {children}
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

const newNav = ({ children }) => {
  return (
    <Navbar collapseOnSelect expand="lg" className="navbar" id="navbar">
      <Container>
        <Navbar.Brand href="#home">Ganesh Anarse</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#experience">Experience</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
            <Nav.Item>
              {children}
            </Nav.Item>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}


export default newNav;
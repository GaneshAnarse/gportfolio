import { useState, useEffect } from "react";
import React from "react";
import "./navbar.css";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const newNav = ({ children }) => {
  return (
    <Navbar collapseOnSelect expand="lg" className="navbar" id="navbar">
      <Container>
        <Navbar.Brand className="nav-brand" href="#home">Ganesh Anarse</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav navbar-toggler-icon-light" />
        <Navbar.Collapse id="responsive-navbar-nav navbar-toggler-icon-light">
          <Nav className="me-auto">
            <Nav.Link className="nav-link" href="#">Home</Nav.Link>
            <Nav.Link className="nav-link" href="#about">About</Nav.Link>
            <Nav.Link className="nav-link" href="#experience">Experience</Nav.Link>
            <Nav.Link className="nav-link" href="#skills">Skills</Nav.Link>
            <Nav.Link className="nav-link" href="#contact">Contact</Nav.Link>
          </Nav>
          <Nav.Link className="nav-link-right">
            <i class="nav-link bi bi-linkedin"></i>
          </Nav.Link>
          <Nav.Link className="nav-link-right">
            <i class="nav-link bi bi-github"></i>
          </Nav.Link>
          <Nav.Link className="nav-link-right">
            <i class="nav-link bi bi-instagram"></i>
          </Nav.Link>
          <Nav.Item>
            {children}
          </Nav.Item>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}


export default newNav;
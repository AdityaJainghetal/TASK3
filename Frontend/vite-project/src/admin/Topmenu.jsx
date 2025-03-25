import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const Topmenu = () => {
  return (
    <>
     <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="home">Home</Nav.Link>
            <Nav.Link as={Link} to="category">Category</Nav.Link>
            <Nav.Link as={Link} to="subcategory">Subcategory</Nav.Link>
            <Nav.Link as={Link} to="display">Display</Nav.Link>

          </Nav>
        </Container>
      </Navbar>
    
    </>
  )
}

export default Topmenu
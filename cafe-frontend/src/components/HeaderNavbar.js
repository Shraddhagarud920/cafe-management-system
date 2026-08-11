import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HeaderNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        {/* Safe internal routing bindings */}
        <Navbar.Brand as={Link} to="/">☕ Cafe Admin Portal</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/" className="fw-bold text-white me-3">Home</Nav.Link>
          <Nav.Link as={Link} to="/admin" className="fw-bold text-warning">Dashboard Queue</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default HeaderNavbar;

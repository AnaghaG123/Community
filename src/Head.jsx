import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { Link } from 'react-router-dom';
import Home from './Home';

const Head = () => {
  return (
    <div>

    <Navbar className="bg-primary">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://icon2.cleanpng.com/20180502/tte/avsjg41ob.webp"
              width="40"
              height="40"
              className="d-inline-block align-top"
            />{' '}
            <span className='fs-4 ms-3 fw-bold'>Community Management</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link to="/" style={{textDecoration:"none"}} className="fs-5 fw-bold text-dark me-5">
              Home
            </Link>
            <Link to="/History" style={{textDecoration:"none"}} className="fs-5 fw-bold text-dark me-5">
              History
            </Link>
            <Link to='/Add' style={{textDecoration:"none"}} className="fs-5 fw-bold text-dark me-5">
              Add
            </Link>
            <Link to='/Expense' style={{textDecoration:"none"}} className="fs-5 fw-bold text-dark">
              Expense 
            </Link>
          </Nav>
        </Navbar.Collapse>

        </Container>
      </Navbar>

        
    </div>
  )
}

export default Head
import { NavDropdown } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import categories from '../../data/categories';
import { FaDoorOpen, FaSignInAlt } from "react-icons/fa";

const UnloggedNavbar = () =>  {
    return (
        <Navbar expand="lg" className="bg-body-tertiary" sticky='top'>
            <Container>
                <Navbar.Brand as={Link} to="/">WooLoo</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <NavDropdown title="Kategorie" id="basic-nav-dropdown">
                        {categories.map(category => <NavDropdown.Item as={Link} to={`/kategoria/${category}`}>{category}</NavDropdown.Item>)}
                    </NavDropdown>
                    <Nav className="ms-auto">
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/logowanie"><FaDoorOpen />Zaloguj się</Nav.Link>
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/rejestracja"><FaSignInAlt />Zarejestruj się</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
  );
}

export default UnloggedNavbar;
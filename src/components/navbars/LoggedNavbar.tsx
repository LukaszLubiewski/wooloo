import { Button, NavDropdown } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import categories from '../../data/categories';
import { AiFillHeart } from "react-icons/ai";
import { FaBasketShopping, FaRegMoneyBill1, FaCirclePlus } from "react-icons/fa6";
import { FaSignOutAlt } from "react-icons/fa";

const LoggedNavbar = () =>  {
    const {logout} = useAuth();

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
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/ulubione"><AiFillHeart /> Ulubione</Nav.Link>
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/twoje-zakupy"><FaBasketShopping /> Twoje zakupy</Nav.Link>
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/twoja-sprzedaz"><FaRegMoneyBill1 />Twoja sprzedaż</Nav.Link>
                        <Nav.Link className='d-flex align-items-center' style={{gap: '3px'}} as={Link} to="/dodaj-ogloszenie"><FaCirclePlus /> Dodaj ogłoszenie</Nav.Link>
                        <Button className='d-flex align-items-center' style={{gap: '3px'}} variant="primary" size="sm" onClick={logout}><FaSignOutAlt />Wyloguj się</Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
  );
}

export default LoggedNavbar;
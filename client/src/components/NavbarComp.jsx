import React, { useState } from 'react';
import { Navbar, Nav, NavDropdown, Container, Form, FormControl, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/NavbarComp.css";
import { LinkContainer } from "react-router-bootstrap"
import logo from '../racisme-logo-EDIT-WHITE.png'
import { useNavigate, Link } from 'react-router-dom';
import Header from './Header';
import DemoBanner from './DemoBanner';

const NavbarComp = () => {
  /*state to show the 1 dropdown menu on mouse hover*/
  const navigate = useNavigate()
  const [query, setQuery] = useState('');
  const [show, setShow] = useState(false);
  const showDropdown = (e)=>{
    setShow(!show);
  }
const hideDropdown = e => {
    setShow(false);
  }
/*state to show the 2 dropdown menu on mouse hover*/ 
const [show2, setShow2] = useState(false);
const showDropdown2 = (e)=>{
  setShow2(!show2);
}
const hideDropdown2 = e => {
  setShow2(false);
}
/*state to show the 3 dropdown menu on mouse hover*/
const [show3, setShow3] = useState(false);
const showDropdown3 = (e)=>{
  setShow3(!show3);
}
const hideDropdown3 = e => {
  setShow3(false);
}
/*state to show the 4 dropdown menu on mouse hover*/
const [show4, setShow4] = useState(false);
const showDropdown4 = (e)=>{
  setShow4(!show4);
}
const hideDropdown4 = e => {
  setShow4(false);
}


  return (
    <div className="header-and-navbar">
    <DemoBanner />
    <Header />
    <Navbar className="color-nav" variant="dark" expand="lg">
      <Container className="nav-container">
        <Navbar.Brand as={Link} to="/" className="d-block d-lg-none">
          <img id="logo-mob" alt="sos-logo" src={logo}></img>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <LinkContainer to="/Racisme" className="dropdown-color">
              <Nav.Link>EL RACISME</Nav.Link>
            </LinkContainer>

            <NavDropdown
            title="QUI SOM" 
            id="basic-nav-dropdown"
            className="dropdown-color"
            show={show}
            onMouseEnter={showDropdown} 
            onMouseLeave={hideDropdown}
             >
              <LinkContainer to="/que-es-sos-racism">
                <NavDropdown.Item>Qui som</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/que-es-sos-racism/historia">
                <NavDropdown.Item>Una mica d’història</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/que-es-sos-racism/objectiu-visio-i-valors">
              <NavDropdown.Item>Visió i objectius</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/que-es-sos-racism/transparencia">
              <NavDropdown.Item >Transparència</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>
              
            <NavDropdown 
            title="CAMPANYES" 
            id="basic-nav-dropdown"
            className="dropdown-color"
            show={show2}
            onMouseEnter={showDropdown2} 
            onMouseLeave={hideDropdown2}
            >
              
            <LinkContainer to="/historic-de-campanyes">
                <NavDropdown.Item >Històric de campanyes</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/campanyes/infanciamigrant">
                <NavDropdown.Item >Infància migrant</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/campanyes/identificacions-per-perfil-etnic">
                <NavDropdown.Item>Identificacions policials per perfil racial</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/campanyes/odi-i-discriminacio">
              <NavDropdown.Item>odi racista</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/campanyes/aixoesracisme">
              <NavDropdown.Item>#AixòésRacisme</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/campanyes/formacio">
              <NavDropdown.Item>Formació</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/agenda">
              <NavDropdown.Item>Agenda</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>

            <NavDropdown 
            title="INFORMA'T" 
            id="basic-nav-dropdown"
            className="dropdown-color"
            show={show3}
            onMouseEnter={showDropdown3} 
            onMouseLeave={hideDropdown3}
            >
              <LinkContainer to="/informat/noticies">
              <NavDropdown.Item>Notícies</NavDropdown.Item>
              </LinkContainer>
              {/* <LinkContainer to="/informat/posicionaments">
              <NavDropdown.Item>Posicionaments</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/reflexions">
              <NavDropdown.Item>Reflexions</NavDropdown.Item>
              </LinkContainer> */}
              <NavDropdown.Divider />
              <LinkContainer to="/informat/publicacions">
              <NavDropdown.Item>Publicacions:</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/publicacions/informes">
              <NavDropdown.Item>Informes</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/publicacions/memories">
              <NavDropdown.Item>Memòries</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/publicacions/relats-reals">
              <NavDropdown.Item>Relats Reals</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/publicacions/altres-publicacions">
              <NavDropdown.Item>Altres publicacions</NavDropdown.Item>
              </LinkContainer>
              <NavDropdown.Divider />
              <LinkContainer to="/multimedia">
              <NavDropdown.Item>Multimedia</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/butlleti-electronic">
              <NavDropdown.Item>Butlletí</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>

            <NavDropdown 
            title="ACTUA" 
            id="basic-nav-dropdown"
            className="dropdown-color"
            show={show4}
            onMouseEnter={showDropdown4} 
            onMouseLeave={hideDropdown4}
            >
              <LinkContainer to="/participa">
              <NavDropdown.Item>Participa</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/associat">
              <NavDropdown.Item>Associa't</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/col-labora">
              <NavDropdown.Item>col·labora</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>
            <LinkContainer to="/contacte" className="dropdown-color">
            <Nav.Link>CONTACTE</Nav.Link>
            </LinkContainer>
            <Link to="/forms/said" style={{ textDecoration: 'none' }}>
              <button id="SAID-btn-mobile" className="d-block d-lg-none">SERVEI D’ATENCIÓ I DENÚNCIA (SAID)</button> 
              </Link>
            <Form onSubmit={(e)=>{ e.preventDefault(); const q = query.trim(); if (q) navigate(`/search/${encodeURIComponent(q)}`); }} className="d-flex">
              
              <FormControl
                type="search"
                placeholder="Buscar"
                className="mr-2"
                id="search-form"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search"
              />
              <Button type="submit" className="search-btn">
                  <i className="fas fa-search"></i>
              </Button>
            </Form>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>


  )
}



export default NavbarComp;
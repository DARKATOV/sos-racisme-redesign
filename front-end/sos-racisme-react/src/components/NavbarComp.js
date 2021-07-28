import React from 'react';
import { Navbar, Nav, NavDropdown, Container, Form, FormControl, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./css/NavbarComp.css";
import { LinkContainer } from "react-router-bootstrap"


const NavbarComp = () => {

  return (


    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/" className="d-block d-sm-none">
          <img id="logo-mob" alt="sos-logo" src="http://www.sosracisme.org/wp-content/uploads/2021/01/sin-mano_negro-transparente.png" ></img>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/Racisme">
              <Nav.Link>EL RACISME</Nav.Link>
            </LinkContainer>

            <NavDropdown title="QUI SOM" id="basic-nav-dropdown">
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
              
            <NavDropdown title="CAMPANYES" id="basic-nav-dropdown">
              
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

            <NavDropdown title="INFORMA'T" id="basic-nav-dropdown">
              <LinkContainer to="/informat/noticies">
              <NavDropdown.Item>Notícies</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/posicionaments">
              <NavDropdown.Item>Posicionaments</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/informat/reflexions">
              <NavDropdown.Item>Reflexions</NavDropdown.Item>
              </LinkContainer>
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

            <NavDropdown title="ACTUA" id="basic-nav-dropdown">
              <LinkContainer to="/participa">
              <NavDropdown.Item>Participa</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/associat">
              <NavDropdown.Item>Associa't</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/fes-un-donatiu">
              <NavDropdown.Item>col·labora</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>
            <LinkContainer to="/contacte">
            <Nav.Link>CONTACTE</Nav.Link>
            </LinkContainer>
            <Form className="d-flex">
              <FormControl
                type="search"
                placeholder="Search"
                className="mr-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>



  )
}



export default NavbarComp;
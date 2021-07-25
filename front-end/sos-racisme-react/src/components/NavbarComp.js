import React from 'react';
import { Navbar, Nav, NavDropdown, Container, Form, FormControl, Button, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./NavbarComp.css";

import Home from './pages/Home'
import Racisme from './pages/Racisme';
import Quisom from './pages/Quisom'
import Quefem from './pages/Quefem';
import Informat from './pages/Informat';
import Actua from './pages/Actua';
import Contacte from './pages/Contacte';



import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";

const NavbarComp = () => {

    return (

<Router>  
        
<Navbar bg="dark" variant="dark" expand="lg">
  <Container>
    {/* <Navbar.Brand href="/">LOGO</Navbar.Brand> */}
    <Navbar.Toggle aria-controls="basic-navbar-nav" />
    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="me-auto">
        <Nav.Link as={Link} to={"/racisme"}>EL RACISME</Nav.Link>

        <NavDropdown title="QUI SOM" id="basic-nav-dropdown">
          <NavDropdown.Item href="/Quisom">Qui som</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Visió i objectius</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">Transparència</NavDropdown.Item>
        </NavDropdown>
        
        <NavDropdown title="QUÈ FEM" id="basic-nav-dropdown">
          <NavDropdown.Item href="/que-fem">Històric de campanyes</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Identificacions policials per perfil racial</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">odi racista</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.4">#AixòésRacisme</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.5">Formació</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.6">Agenda</NavDropdown.Item>
        </NavDropdown>

        <NavDropdown title="INFORMA'T" id="basic-nav-dropdown">
        <NavDropdown.Item href="/informat">Informa't</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Notícies</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">Posicionaments</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.4">Reflexions</NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item href="#action/3.4">Publicacions:</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2"></NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">Informes</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Memòries</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">Relats Reals</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Altres publicacions</NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item href="#action/3.3">Multimedia</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Butlletí</NavDropdown.Item>
        </NavDropdown>

        <NavDropdown title="ACTUA" id="basic-nav-dropdown">
          <NavDropdown.Item href="/Actua">Participa</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.2">Associa't</NavDropdown.Item>
          <NavDropdown.Item href="#action/3.3">col·labora</NavDropdown.Item>
        </NavDropdown>
        <Nav.Link as={Link} to={"/contacte"}>CONTACTE</Nav.Link>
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


<Switch>
    <Route exact path="/" component={Home}/>
    <Route exact path="/racisme" component={Racisme}/>
    <Route exact path="/Quisom" component={Quisom}/>
    <Route exact path="/que-fem" component={Quefem}/>
    <Route exact path="/informat" component={Informat}/>
    <Route exact path="/actua" component={Actua}/>
    <Route exact path="/contacte" component={Contacte}/>


 </Switch>

</Router>
    )
}



export default NavbarComp;
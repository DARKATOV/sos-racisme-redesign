import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
// import  { BrowserRouter as Router } from 'react-router-dom'
// import Navbar from './components/Navbar';
import NavbarComp from './components/NavbarComp';
function App() {
  return (
    // <Router>
    //  {/* <Header /> */}
    //  <Navbar />
    // </Router>

    <div>
      <Header />
      <NavbarComp />
      <div className="fake-content"></div>
      <Footer />
    </div>
  );
}

export default App;

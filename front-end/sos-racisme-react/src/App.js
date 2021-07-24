import './App.css';
import Header from './components/Header';
import  { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar';
function App() {
  return (
    <Router>
     {/* <Header /> */}
     <Navbar />
    </Router>
  );
}

export default App;

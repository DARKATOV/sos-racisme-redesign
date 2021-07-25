import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom'
import Dropdown from './Dropdown';

const Navbar = () => {
    const [click, setClick] = useState(false);

    const [dropdown, setDropdown] = useState(false);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    //theres is an error here 
    const onMouseEnter = () => {
        console.log('youre on the item')
        if (window.innerWidth < 960) {
            setDropdown(false);
        } else {
            setDropdown(true);
        }
    };

    const onMouseLeave = () => {
        if (window.innerWidth < 960) {
            setDropdown(false);
        } else {
            setDropdown(false);
        }
    };

    return (
        <nav className="navbar">
            <Link to='/'>
            </Link>
            <div className="menu-icon" onClick={handleClick}>
                <i className={click ? 'fas fa-times' : 'fas fa-bars'}></i>
            </div>
            <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                <li className='nav-item'>
                    <Link to="/Racisme" className='nav-links' onClick={closeMobileMenu}>EL RACISME</Link>
                </li>
                <li className='nav-item'
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                >
                    <Link to="/about-us" className='nav-links' onClick={closeMobileMenu}>QUI SOM <i className='fas fa-caret-down'></i></Link>
                    {dropdown && <Dropdown />}
                </li>
                <li className='nav-item'>
                    <Link to="/what-we-do" className='nav-links' onClick={closeMobileMenu}>QUÈ FEM <i className='fas fa-caret-down'></i></Link>
                    {dropdown && <Dropdown />}
                </li>
                <li className='nav-item'>
                    <Link to="/information" className='nav-links' onClick={closeMobileMenu}>INFORMA’T <i className='fas fa-caret-down'></i></Link>
                    {dropdown && <Dropdown />}
                </li>
                <li className='nav-item'>
                    <Link to="/actua" className='nav-links' onClick={closeMobileMenu}>ACTUA <i className='fas fa-caret-down'></i></Link>
                    {dropdown && <Dropdown />}
                </li>
                <li className='nav-item'>
                    <Link to="/contact" className='nav-links' onClick={closeMobileMenu}>CONTACTE</Link>
                </li>
            </ul>
            <label for="site-search">s</label>
            <input type="search" id="site-search" name="q"
                aria-label="Search through site content"></input>
        </nav>
    )
}
export default Navbar;
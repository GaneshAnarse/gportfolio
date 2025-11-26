// import React from 'react';
import './navbar.css';

const Navbar = () => {
    return (
        <nav id='navbar' className="navbar">
            <div className='navbar-left'>
                <a href="/" className="logo">
                    MyLogo
                </a>
            </div>
            <div className='navbar-right'>
                <ul>
                    <li>
                        <a href='/home'>
                            Home
                        </a>
                    </li>
                    <li>
                        <a href='/about'>
                            About
                        </a>
                    </li>
                    <li>
                        <a href='/experience'>
                            Experience
                        </a>
                    </li>
                    <li>
                        <a href='/skills'>
                            Skills
                        </a>
                    </li>
                    <li>
                        <a href='/contact'>
                            Contact
                        </a>
                    </li>
                    <li>
                        <button className='dark-mode-button'>
                            Switch to dark mode
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
import React, { useState } from "react";
import "./Header.css";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const handleNavigation = (path) => {
        closeMenu();
        window.location.href = path;
    };

    return (
        <header className="header-gym">
            <div className="header-gym__logo">Tempi</div>

            <div className="header-gym__menu-icon" onClick={toggleMenu}>
                {menuOpen ? <FiX /> : <FiMenu />}
            </div>

            <nav className={`header-gym__nav ${menuOpen ? "open" : ""}`}>
                <a href="/" className="header-gym__link" onClick={() => handleNavigation("/")}>
                    Home
                </a>
                <a href="/about" className="header-gym__link" onClick={() => handleNavigation("/about")}>
                    About
                </a>
                <a href="/trainers" className="header-gym__link" onClick={() => handleNavigation("/trainers")}>
                    Trainers
                </a>
                <a href="/contact" className="header-gym__link" onClick={() => handleNavigation("/contact")}>
                    Contact
                </a>
                <a href="/coming-soon" className="header-gym__link" onClick={() => handleNavigation("/coming-soon")}>
                    Coming soon
                </a>
            </nav>
        </header>
    );
};

export default Header;
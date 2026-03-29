import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-inner">
                <h2 className="logo">&lt;Febian Nurwanto/&gt;</h2>
                <div 
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i className="bi bi-list"></i>
                </div>
                <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
                    <li>
                        <NavLink to="/" onClick={() => setMenuOpen(false)}>HOME</NavLink>
                    </li>
                    <li>
                        <NavLink to="/experience" onClick={() => setMenuOpen(false)}>EXPERIENCES</NavLink>
                    </li>
                    <li>
                        <NavLink to="/projects" onClick={() => setMenuOpen(false)}>PROJECTS</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" onClick={() => setMenuOpen(false)}>ABOUT</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
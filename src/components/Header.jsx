import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <nav className="navbar navbar-expand-lg fixed-top" style={{ backgroundColor: '#0d6efd' }}>
            <div className="container">
                {/* Brand */}
                <Link className="navbar-brand fw-bold text-white" to="/">PNCOURSE</Link>

                {/* Toggler */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/courses">Courses</Link>
                        </li>
                    </ul>

                    {/* Right side buttons */}
                    <div className="d-flex gap-2">
                        <Link to="/login" className="btn btn-outline-light">Login</Link>
                        <Link to="/register" className="btn btn-light text-primary fw-bold">Register</Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;

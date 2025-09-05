import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();


    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">FlightDeck360</Link>
                <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div id="nav" className="collapse navbar-collapse">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/flights">Flights</NavLink>
                        </li>
                        {user?.role === 'passenger' && (
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/manage">My Bookings</NavLink>
                            </li>
                        )}
                        {user?.role === 'admin' && (
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/manage">Manage Bookings</NavLink>
                            </li>
                        )}
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        {!user ? (
                            <>
                                <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
                                <li className="nav-item"><NavLink className="nav-link" to="/register">Register</NavLink></li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <span className="navbar-text me-3">Hello, {user.name} ({user.role})</span>
                                </li>
                                <li className="nav-item">
                                    <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>


    )
}

export default Navbar
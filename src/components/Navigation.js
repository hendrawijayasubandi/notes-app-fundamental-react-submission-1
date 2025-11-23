import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
    const location = useLocation();

    return (
        <nav className="navigation">
            <div className="nav-brand">
                <Link to="/">Notes App</Link>
            </div>
            <ul className="nav-links">
                <li>
                    <Link
                        to="/"
                        className={location.pathname === '/' ? 'active' : ''}
                    >
                        Active Notes
                    </Link>
                </li>
                <li>
                    <Link
                        to="/archives"
                        className={location.pathname === '/archives' ? 'active' : ''}
                    >
                        Archives
                    </Link>
                </li>
                <li>
                    <Link
                        to="/notes/new"
                        className={location.pathname === '/notes/new' ? 'active' : ''}
                    >
                        Add Note
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;

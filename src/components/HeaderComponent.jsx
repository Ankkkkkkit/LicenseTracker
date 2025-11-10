import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Make sure this path is correct

export default function HeaderComponent() {
    // Destructure userRole and logout from the hook
    const { logout, userRole } = useAuth();

    const ROLES = {
        ADMIN: 'ROLE_ADMIN', // TO-DO--ROLE
        NETWORK_ADMIN: 'ROLE_NETWORK_ADMIN',
        SECURITY_HEAD:'ROLE_SECURITY_HEAD',
        OPERATIONS_MANAGER:'ROLE_OPERATIONS_MANAGER',
        


    };

    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/dashboard">LicenseTracker</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-nav" aria-controls="main-nav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="main-nav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            
                            {/* --- Links for all authenticated users --- */}
                            <li className="nav-item">
                                <NavLink to="/devices" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Devices</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/licenses" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Licenses</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/alerts" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Alerts</NavLink>
                            </li>

                            {/* --- ADMIN-ONLY Links --- */}
                            {/* We use logical AND (&&) to render elements conditionally */}
                            {userRole === ROLES.ADMIN && (
                                <>
                                    <li className="nav-item">
                                        <NavLink to="/users/manage" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>User Management</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/assign" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Assign</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/vendors" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Vendors</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/reports" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Reports</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/audit-logs" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Audit Logs</NavLink>
                                    </li>
                                </>
                            )}
                            {userRole === ROLES.NETWORK_ADMIN && (
                                <>
                                    
                                    <li className="nav-item">
                                        <NavLink to="/assign" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Assign</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/vendors" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Vendors</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/reports" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Reports</NavLink>
                                    </li>
                                    
                                </>
                            )}
                            {userRole === ROLES.SECURITY_HEAD && (
                                <>
                                    
                                    <li className="nav-item">
                                        <NavLink to="/audit-logs" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Audit Logs</NavLink>
                                    </li>
                                </>
                            )}

                             {userRole === ROLES.OPERATIONS_MANAGER && (
                                <>
                                    <li className="nav-item">
                                        <NavLink to="/users/manage" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>User Management</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/assign" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Assign</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/vendors" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Vendors</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/reports" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Reports</NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink to="/audit-logs" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Audit Logs</NavLink>
                                    </li>
                                </>
                            )}
                            {/* --- Link for all users (example) --- */}
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/ai-assistant">AI Assistant</NavLink>
                            </li>

                        </ul>
                        <button className="btn btn-outline-light" onClick={logout}>Sign Out</button>
                    </div>
                </div>
            </nav>
        </header>
    );
}
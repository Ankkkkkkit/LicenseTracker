import React, { createContext, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // Import the decoder

const AuthContext = createContext(null);

/**
 * Helper function to get the role from the token in localStorage.
 */
const getRoleFromToken = () => {
    const token = localStorage.getItem('userToken');
    if (token) {
        try {
            const decodedToken = jwtDecode(token);
            return decodedToken.role;
        } catch (error) {
            console.error("Failed to decode token", error);
            localStorage.removeItem('userToken');
            return null;
        }
    }
    return null;
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('userToken'));
    // Initialize role state by decoding the token on load
    const [userRole, setUserRole] = useState(() => getRoleFromToken());
    const navigate = useNavigate();

    const login = useCallback(() => {
        // Token is already set by UserService.
        // We just update state and get the role.
        const role = getRoleFromToken();
        setIsAuthenticated(true);
        setUserRole(role);
        navigate('/dashboard');
    }, [navigate]);

    const logout = useCallback(() => {
        localStorage.removeItem('userToken');
        setIsAuthenticated(false);
        setUserRole(null); // Clear the role on logout
        navigate('/login', { replace: true });
    }, [navigate]);

    // Include userRole in the context value
    const value = { isAuthenticated, userRole, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
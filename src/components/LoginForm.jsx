import React, { useState } from 'react';
import UserService from '../service/UserService';
import { useAuth } from '../context/AuthContext';

export default function LoginForm() {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { login } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (!credentials.email || !credentials.password) {
            setError('Email and password are required.');
            return;
        }
        setLoading(true);
        try {
            // Assuming your UserService.login takes a credentials object
            const response = await UserService.login(credentials);
            // The `response` from UserService.login is the token string itself.
            if (response) {
                // On success, call the login function from our AuthContext
                login();
            } else {
                // Handle cases where the API returns a success status but no data (unlikely but safe)
                setError('Invalid username or password.');
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container d-flex align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
            <div className="card shadow-sm w-100" style={{ maxWidth: 480 }}>
                <div className="card-body p-4">
                    <h4 className="card-title text-center mb-4">Sign in to License Tracker</h4>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="form-control"
                                value={credentials.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="form-control"
                                value={credentials.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="d-grid mt-4">
                            <button className="btn btn-primary" type="submit" disabled={loading}>
                                {loading ? 'Signing in…' : 'Sign in'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}




import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UserService from '../service/UserService';

export default function UserForm() {
    const { id } = useParams(); // Get the user ID from the URL if it exists
    const isEditMode = Boolean(id);

    // Initialize state differently based on whether we are creating or editing.
    // This prevents the default role from overriding the fetched role in edit mode.
    const [formData, setFormData] = useState(
        isEditMode ? { email: '', role: '', password: '' } : { email: '', password: '', role: 'IT_AUDITOR' }
    );
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const roles = [
        "IT_AUDITOR", "PROCUREMENT_LEAD", "NETWORK_ADMIN", "SECURITY_HEAD",
        "NETWORK_ENGINEER", "COMPLIANCE_LEAD", "PRODUCT_OWNER", "COMPLIANCE_OFFICER",
        "PROCUREMENT_OFFICER", "OPERATIONS_MANAGER", "ADMIN"
    ];

    // If in edit mode, fetch the user's data when the component mounts
    useEffect(() => {
        if (isEditMode) {
            UserService.getUser(id)
                .then(response => {
                    const { email, role } = response.data;
                    setFormData({ email, role, password: '' }); // Don't pre-fill password for security
                })
                .catch(err => {
                    console.error("Failed to fetch user:", err);
                    setError("Failed to load user data for editing.");
                });
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // In edit mode, if the password field is empty, we don't want to send it
        const dataToSend = { ...formData };
        if (isEditMode && !dataToSend.password) {
            delete dataToSend.password;
        }

        const submission = isEditMode
            ? UserService.updateUser(id, dataToSend)
            : UserService.registerUser(dataToSend);

        submission.then(() => {
            alert(`User ${isEditMode ? 'updated' : 'registered'} successfully!`);
            navigate('/users/manage');
        }).catch(err => {
            setError(err.response?.data?.message || `User ${isEditMode ? 'update' : 'registration'} failed. Please try again.`);
        });
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-header">
                            <h2 className="mb-0">{isEditMode ? 'Edit User' : 'Add New User'}</h2>
                        </div>
                        <div className="card-body">
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Email address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder={isEditMode ? "Leave blank to keep current password" : ""}
                                        required={!isEditMode} // Password is only required for new users
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Role</label>
                                    <select name="role" value={formData.role} onChange={handleChange} className="form-select">
                                        {roles.map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-primary w-100">
                                    {isEditMode ? 'Update User' : 'Register User'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
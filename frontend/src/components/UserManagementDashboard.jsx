// import React, { useState, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import UserService from '../service/UserService';

// export default function UserManagementDashboard() {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     const fetchUsers = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await UserService.getUsers();
//             setUsers(response.data);
//         } catch (err) {
//             setError('Failed to load users.');
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchUsers();
//     }, [fetchUsers]);

//     const handleDelete = async (userId) => {
//         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
//             try {
//                 await UserService.deleteUser(userId);
//                 // Refresh the list after deletion
//                 fetchUsers();
//             } catch (err) {
//                 alert(`Failed to delete user: ${err.response?.data?.message || err.message}`);
//             }
//         }
//     };

//     if (loading) return <div className="container mt-4 text-center"><h3>Loading Users...</h3></div>;

//     return (
//         <main className="container my-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h1 className="h3 mb-0 text-gray-800">User Management</h1>
//                 <button onClick={() => navigate('/users')} className="btn btn-primary">
//                     <i className="fas fa-plus me-2"></i>Add New User
//                 </button>
//             </div>

//             {error && <div className="alert alert-danger">{error}</div>}

//             <div className="card shadow-sm">
//                 <div className="card-body p-0">
//                     <div className="table-responsive">
//                         <table className="table table-hover align-middle mb-0">
//                             <thead className="table-light">
//                                 <tr>
//                                     <th scope="col" className="ps-4">Email</th>
//                                     <th>Role</th>
//                                     <th className="pe-4 text-end">Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {users.length > 0 ? (
//                                     users.map((user) => (
//                                         <tr key={user.id}>
//                                             <td className="ps-4">{user.email}</td>
//                                             <td><span className={`badge bg-${user.role === 'ADMIN' ? 'primary' : 'secondary'}`}>{user.role}</span></td>
//                                             <td className="pe-4 text-end">
//                                                 {/* The edit button can be implemented later by navigating to a modified UserForm */}
//                                                 <button onClick={() => navigate(`/users/edit/${user.id}`)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
//                                                 <button
//                                                     onClick={() => handleDelete(user.id)}
//                                                     className="btn btn-sm btn-outline-danger"
//                                                 >
//                                                     Delete
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     !error && <tr><td colSpan="3" className="text-center py-4">No users found.</td></tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </div>
//         </main>
//     );
// }



import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-badge"></div></td>
        <td className="pe-4">
          <div className="d-flex justify-content-end gap-2">
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        </td>
      </tr>
    ))}
  </>
);

const DeleteConfirmModal = ({ show, onClose, onConfirm, userEmail, isDeleting }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header-custom">
          <div className="modal-icon-danger">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h5 className="modal-title">Delete User</h5>
        </div>
        <div className="modal-body-custom">
          <p className="text-muted mb-0">
            Are you sure you want to delete user <strong>{userEmail}</strong>? This action cannot be undone.
          </p>
        </div>
        <div className="modal-footer-custom">
          <button className="btn btn-outline-secondary" onClick={onClose} disabled={isDeleting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isDeleting}>
            <i className={`fas ${isDeleting ? 'fa-spinner fa-spin' : 'fa-trash-alt'} me-2`}></i>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function UserManagementDashboard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, userId: null, userEmail: null });
    const [deletingId, setDeletingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await UserService.getUsers();
            setUsers(response.data);
        } catch (err) {
            setError('Failed to load users.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleDelete = async () => {
        setDeletingId(deleteModal.userId);
        try {
            await UserService.deleteUser(deleteModal.userId);
            setDeleteModal({ show: false, userId: null, userEmail: null });
            fetchUsers();
        } catch (err) {
            setError(`Failed to delete user: ${err.response?.data?.message || err.message}`);
            setDeleteModal({ show: false, userId: null, userEmail: null });
        } finally {
            setDeletingId(null);
        }
    };

    const getRoleColor = (role) => {
        const colors = {
            'ADMIN': 'danger',
            'MANAGER': 'warning',
            'USER': 'primary',
            'VIEWER': 'secondary'
        };
        return colors[role?.toUpperCase()] || 'secondary';
    };

    const getRoleIcon = (role) => {
        const icons = {
            'ADMIN': 'fa-shield-alt',
            'MANAGER': 'fa-user-tie',
            'USER': 'fa-user',
            'VIEWER': 'fa-eye'
        };
        return icons[role?.toUpperCase()] || 'fa-user';
    };

    const filteredUsers = users.filter(user => 
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getAdminCount = () => users.filter(u => u.role === 'ADMIN').length;
    const getUserCount = () => users.filter(u => u.role === 'USER').length;

    if (loading) {
        return (
            <div className="user-management-dashboard container-fluid mt-4 px-4">
                <div className="page-header mb-4">
                    <div className="skeleton skeleton-title"></div>
                </div>
                <div className="card border-0 shadow-sm">
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table mb-0">
                                <tbody>
                                    <LoadingSkeleton />
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <main className="user-management-dashboard container-fluid mt-4 px-4">
            <DeleteConfirmModal 
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, userId: null, userEmail: null })}
                onConfirm={handleDelete}
                userEmail={deleteModal.userEmail}
                isDeleting={deletingId === deleteModal.userId}
            />

            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-users me-2 text-primary"></i>
                            User Management
                        </h1>
                        <p className="text-muted mb-0">
                            Manage user accounts and permissions
                        </p>
                    </div>
                    <button 
                        onClick={() => navigate('/users')} 
                        className="btn btn-primary btn-lg shadow-sm"
                    >
                        <i className="fas fa-user-plus me-2"></i>
                        Add User
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-users"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Total Users</div>
                                    <div className="h4 mb-0 fw-bold">{users.length}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-danger bg-opacity-10 text-danger me-3">
                                    <i className="fas fa-shield-alt"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Administrators</div>
                                    <div className="h4 mb-0 fw-bold">{getAdminCount()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-success bg-opacity-10 text-success me-3">
                                    <i className="fas fa-user-check"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Regular Users</div>
                                    <div className="h4 mb-0 fw-bold">{getUserCount()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Section */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body py-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-md-8">
                            <div className="input-group search-box">
                                <span className="input-group-text bg-white border-end-0">
                                    <i className="fas fa-search text-muted"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control border-start-0 ps-0"
                                    placeholder="Search by email or role..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                {searchTerm && (
                                    <button 
                                        className="btn btn-link text-muted"
                                        onClick={() => setSearchTerm('')}
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="d-flex justify-content-end">
                                <button 
                                    className="btn btn-outline-secondary"
                                    onClick={fetchUsers}
                                    title="Refresh"
                                >
                                    <i className="fas fa-sync-alt me-2"></i>
                                    Refresh
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Error Alert */}
            {error && (
                <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center mb-4 alert-dismissible fade show" role="alert">
                    <i className="fas fa-exclamation-circle fa-lg me-3"></i>
                    <div className="flex-grow-1">
                        <strong>Error:</strong> {error}
                    </div>
                    <button 
                        type="button" 
                        className="btn-close" 
                        onClick={() => setError(null)}
                    ></button>
                </div>
            )}

            {/* Main Table Card */}
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold">
                            <i className="fas fa-list me-2 text-primary"></i>
                            User List
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            {filteredUsers.length} user(s)
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 modern-table">
                            <thead>
                                <tr>
                                    <th className="ps-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">User</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Role</span>
                                    </th>
                                    <th className="pe-4 py-3 text-end">
                                        <span className="text-muted text-uppercase small fw-semibold">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user) => (
                                        <tr key={user.id} className="table-row-hover">
                                            <td className="ps-4 py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="user-avatar me-3">
                                                        <i className="fas fa-user"></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold text-dark">{user.email}</div>
                                                        <small className="text-muted">User ID: {user.id}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <span className={`badge bg-${getRoleColor(user.role)} bg-opacity-10 text-${getRoleColor(user.role)} px-3 py-2`}>
                                                    <i className={`fas ${getRoleIcon(user.role)} me-1`}></i>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="pe-4 py-3">
                                                <div className="d-flex justify-content-end gap-2">
                                                    <button 
                                                        onClick={() => navigate(`/users/edit/${user.id}`)} 
                                                        className="btn btn-sm btn-outline-primary action-btn"
                                                    >
                                                        <i className="fas fa-edit me-1"></i>
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteModal({ show: true, userId: user.id, userEmail: user.email })}
                                                        className="btn btn-sm btn-outline-danger action-btn"
                                                        disabled={deletingId === user.id}
                                                    >
                                                        <i className={`fas ${deletingId === user.id ? 'fa-spinner fa-spin' : 'fa-trash-alt'} me-1`}></i>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    !error && (
                                        <tr>
                                            <td colSpan="3" className="text-center py-5">
                                                <div className="empty-state">
                                                    <i className="fas fa-users fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                    <h5 className="text-dark mb-2">No Users Found</h5>
                                                    <p className="text-muted mb-3">
                                                        {searchTerm 
                                                            ? 'Try adjusting your search' 
                                                            : 'Get started by adding your first user'}
                                                    </p>
                                                    {!searchTerm && (
                                                        <button 
                                                            className="btn btn-primary"
                                                            onClick={() => navigate('/users')}
                                                        >
                                                            <i className="fas fa-user-plus me-2"></i>
                                                            Add Your First User
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <style>{`
                .user-management-dashboard {
                    background: #f8f9fa;
                    min-height: 100vh;
                }

                .page-header {
                    padding-bottom: 1rem;
                    border-bottom: 2px solid #e9ecef;
                }

                /* Stats Cards */
                .stats-card {
                    transition: transform 0.2s ease, box-shadow 0.2s ease;
                }

                .stats-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 16px rgba(0,0,0,0.1) !important;
                }

                .stats-icon {
                    width: 56px;
                    height: 56px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                }

                /* Search Box */
                .search-box {
                    border: 2px solid #e9ecef;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                }

                .search-box:focus-within {
                    border-color: #667eea;
                    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
                }

                .search-box .form-control {
                    border: none;
                    box-shadow: none;
                }

                .search-box .form-control:focus {
                    border: none;
                    box-shadow: none;
                }

                /* User Avatar */
                .user-avatar {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1rem;
                }

                /* Modern Table */
                .modern-table thead {
                    background: #f8f9fa;
                    border-bottom: 2px solid #e9ecef;
                }

                .modern-table tbody tr {
                    transition: all 0.2s ease;
                    border-bottom: 1px solid #f0f0f0;
                }

                .modern-table tbody tr:hover {
                    background: #f8f9fc;
                    transform: scale(1.001);
                }

                /* Action Buttons */
                .action-btn {
                    padding: 0.375rem 0.75rem;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 6px;
                    transition: all 0.2s ease;
                    font-size: 0.875rem;
                    white-space: nowrap;
                }

                .action-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                }

                .action-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }

                .btn-outline-primary:hover {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-color: transparent;
                }

                /* Badge Enhancements */
                .badge {
                    font-weight: 600;
                    letter-spacing: 0.3px;
                    font-size: 0.75rem;
                }

                /* Empty State */
                .empty-state {
                    padding: 2rem;
                }

                /* Modal */
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1050;
                    animation: fadeIn 0.2s ease;
                }

                .modal-content {
                    background: white;
                    border-radius: 12px;
                    max-width: 450px;
                    width: 90%;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                    animation: slideUp 0.3s ease;
                }

                .modal-header-custom {
                    padding: 2rem 2rem 1rem;
                    text-align: center;
                }

                .modal-icon-danger {
                    width: 64px;
                    height: 64px;
                    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                    color: white;
                    font-size: 1.5rem;
                }

                .modal-title {
                    font-weight: 700;
                    color: #2c3e50;
                    margin: 0;
                }

                .modal-body-custom {
                    padding: 1rem 2rem;
                    text-align: center;
                }

                .modal-footer-custom {
                    padding: 1rem 2rem 2rem;
                    display: flex;
                    gap: 1rem;
                    justify-content: center;
                }

                .modal-footer-custom .btn {
                    min-width: 120px;
                }

                /* Loading Skeleton */
                .skeleton {
                    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                    background-size: 200% 100%;
                    animation: loading 1.5s infinite;
                    border-radius: 4px;
                }

                .skeleton-title {
                    height: 32px;
                    width: 250px;
                    margin-bottom: 1rem;
                }

                .skeleton-text {
                    height: 16px;
                    width: 80%;
                }

                .skeleton-badge {
                    height: 24px;
                    width: 80px;
                    border-radius: 12px;
                }

                .skeleton-button {
                    height: 36px;
                    width: 70px;
                    border-radius: 6px;
                }

                @keyframes loading {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideUp {
                    from {
                        transform: translateY(20px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }

                /* Alert Animation */
                .alert {
                    animation: slideDown 0.3s ease;
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Button Enhancements */
                .btn {
                    font-weight: 500;
                    transition: all 0.2s ease;
                }

                .btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border: none;
                }

                .btn-primary:hover {
                    background: linear-gradient(135deg, #5568d3 0%, #65408b 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
                }

                .btn-danger {
                    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
                    border: none;
                }

                .btn-danger:hover:not(:disabled) {
                    background: linear-gradient(135deg, #d62c1a 0%, #a93226 100%);
                    transform: translateY(-1px);
                }

                .btn-danger:disabled {
                    opacity: 0.6;
                }

                /* Card Shadow */
                .shadow-sm {
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
                }

                /* Responsive */
                @media (max-width: 768px) {
                    .page-header .d-flex {
                        flex-direction: column;
                        align-items: flex-start !important;
                        gap: 1rem;
                    }

                    .page-header .btn {
                        width: 100%;
                    }

                    .action-btn {
                        padding: 0.25rem 0.5rem;
                        font-size: 0.8rem;
                    }

                    .user-avatar {
                        width: 36px;
                        height: 36px;
                        font-size: 0.9rem;
                    }

                    .stats-icon {
                        width: 48px;
                        height: 48px;
                        font-size: 1.25rem;
                    }
                }
            `}</style>
        </main>
    );
}
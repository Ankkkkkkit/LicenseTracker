// import React, { useState, useEffect, useCallback } from 'react';
// import VendorService from '../../service/VendorService';
// import VendorForm from './VendorForm';

// export default function VendorDashboard() {
//     const [vendors, setVendors] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [showForm, setShowForm] = useState(false);
//     const [vendorToEdit, setVendorToEdit] = useState(null);

//     const fetchVendors = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await VendorService.getAllVendors();
//             setVendors(response.data);
//         } catch (err) {
//             setError(err.response?.data?.message || 'Failed to fetch vendors.');
//         }
//         setLoading(false);
//     }, []);

//     useEffect(() => {
//         fetchVendors();
//     }, [fetchVendors]);

//     const handleAddClick = () => {
//         setVendorToEdit(null);
//         setShowForm(true);
//     };

//     const handleSave = () => {
//         setShowForm(false);
//         setVendorToEdit(null);
//         fetchVendors(); // Refresh the list after saving
//     };

//     const handleDelete = async (vendorId) => {
//         if (window.confirm('Are you sure you want to delete this vendor? This could affect existing licenses.')) {
//             try {
//                 await VendorService.deleteVendor(vendorId);
//                 fetchVendors(); // Refresh the list
//             } catch (err) {
//                 setError(err.response?.data?.message || 'Failed to delete vendor.');
//             }
//         }
//     };

//     const handleEdit = (vendor) => {
//         setVendorToEdit(vendor);
//         setShowForm(true);
//     };

//     const handleCancel = () => {
//         setShowForm(false);
//         setVendorToEdit(null);
//     };

//     return (
//         <div className="container mt-4">
//             <div className="card shadow-sm">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                     <h4 className="mb-0">Manage Vendors</h4>
//                     <button className="btn btn-primary" onClick={handleAddClick} disabled={showForm}>
//                         + Add Vendor
//                     </button>
//                 </div>
//                 <div className="card-body">
//                     {error && <div className="alert alert-danger">{error}</div>}
//                     {showForm && <VendorForm onSave={handleSave} onCancel={handleCancel} vendorToEdit={vendorToEdit} />}

//                     <div className="table-responsive mt-3">
//                         <table className="table table-striped table-hover">
//                             <thead className="table-dark">
//                                 <tr>
//                                     <th>Vendor Name</th>
//                                     <th>Support Email</th>
//                                     <th>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading ? (
//                                     <tr><td colSpan="3" className="text-center">Loading...</td></tr>
//                                 ) : vendors.length > 0 ? (
//                                     vendors.map(vendor => (
//                                         <tr key={vendor.vendorId}>
//                                             <td>{vendor.vendorName}</td>
//                                             <td>{vendor.supportEmail}</td>
//                                             <td>
//                                                 <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(vendor)}>
//                                                     Edit
//                                                 </button>
//                                                 <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(vendor.vendorId)}>Delete</button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr><td colSpan="3" className="text-center">No vendors found. Add one to get started.</td></tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }




import React, { useState, useEffect, useCallback } from 'react';
import VendorService from '../../service/VendorService';
import VendorForm from './VendorForm';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td className="pe-4">
          <div className="d-flex gap-2">
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        </td>
      </tr>
    ))}
  </>
);

const DeleteConfirmModal = ({ show, onClose, onConfirm, vendorName, isDeleting }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header-custom">
          <div className="modal-icon-danger">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h5 className="modal-title">Delete Vendor</h5>
        </div>
        <div className="modal-body-custom">
          <p className="text-muted mb-0">
            Are you sure you want to delete vendor <strong>{vendorName}</strong>? This could affect existing licenses. This action cannot be undone.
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

export default function VendorDashboard() {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [vendorToEdit, setVendorToEdit] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, vendorId: null, vendorName: null });
    const [deletingId, setDeletingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchVendors = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await VendorService.getAllVendors();
            setVendors(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch vendors.');
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchVendors();
    }, [fetchVendors]);

    const handleAddClick = () => {
        setVendorToEdit(null);
        setShowForm(true);
    };

    const handleSave = () => {
        setShowForm(false);
        setVendorToEdit(null);
        fetchVendors();
    };

    const handleDelete = async () => {
        setDeletingId(deleteModal.vendorId);
        try {
            await VendorService.deleteVendor(deleteModal.vendorId);
            setDeleteModal({ show: false, vendorId: null, vendorName: null });
            fetchVendors();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete vendor.');
            setDeleteModal({ show: false, vendorId: null, vendorName: null });
        } finally {
            setDeletingId(null);
        }
    };

    const handleEdit = (vendor) => {
        setVendorToEdit(vendor);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setVendorToEdit(null);
    };

    const filteredVendors = vendors.filter(vendor => 
        vendor.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.supportEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="vendor-dashboard container-fluid mt-4 px-4">
            <DeleteConfirmModal 
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, vendorId: null, vendorName: null })}
                onConfirm={handleDelete}
                vendorName={deleteModal.vendorName}
                isDeleting={deletingId === deleteModal.vendorId}
            />

            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-building me-2 text-primary"></i>
                            Vendor Management
                        </h1>
                        <p className="text-muted mb-0">
                            Manage software vendors and their contact information
                        </p>
                    </div>
                    <button 
                        className="btn btn-primary btn-lg shadow-sm" 
                        onClick={handleAddClick} 
                        disabled={showForm}
                    >
                        <i className="fas fa-plus-circle me-2"></i>
                        Add Vendor
                    </button>
                </div>
            </div>

            {/* Stats Card */}
            <div className="row g-3 mb-4">
                <div className="col-md-6 col-lg-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-building"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Total Vendors</div>
                                    <div className="h4 mb-0 fw-bold">{vendors.length}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vendor Form Card */}
            {showForm && (
                <div className="card border-0 shadow-sm mb-4 form-card">
                    <div className="card-header bg-gradient-primary text-white py-3">
                        <h5 className="mb-0">
                            <i className={`fas ${vendorToEdit ? 'fa-edit' : 'fa-plus-circle'} me-2`}></i>
                            {vendorToEdit ? 'Edit Vendor' : 'Add New Vendor'}
                        </h5>
                    </div>
                    <div className="card-body p-4">
                        <VendorForm onSave={handleSave} onCancel={handleCancel} vendorToEdit={vendorToEdit} />
                    </div>
                </div>
            )}

            {/* Search Section */}
            {!showForm && (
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
                                        placeholder="Search by vendor name or email..."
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
                                        onClick={fetchVendors}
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
            )}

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
                            Vendor List
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            {filteredVendors.length} vendor(s)
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 modern-table">
                            <thead>
                                <tr>
                                    <th className="ps-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Vendor</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Support Email</span>
                                    </th>
                                    <th className="pe-4 py-3 text-end">
                                        <span className="text-muted text-uppercase small fw-semibold">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <LoadingSkeleton />
                                ) : filteredVendors.length > 0 ? (
                                    filteredVendors.map(vendor => (
                                        <tr key={vendor.vendorId} className="table-row-hover">
                                            <td className="ps-4 py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="vendor-icon me-3">
                                                        <i className="fas fa-building"></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold text-dark">{vendor.vendorName}</div>
                                                        <small className="text-muted">ID: {vendor.vendorId}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <i className="fas fa-envelope text-muted me-2"></i>
                                                    <a href={`mailto:${vendor.supportEmail}`} className="text-primary text-decoration-none">
                                                        {vendor.supportEmail}
                                                    </a>
                                                </div>
                                            </td>
                                            <td className="pe-4 py-3">
                                                <div className="d-flex justify-content-end gap-2">
                                                    <button 
                                                        className="btn btn-sm btn-outline-primary action-btn" 
                                                        onClick={() => handleEdit(vendor)}
                                                        disabled={showForm}
                                                    >
                                                        <i className="fas fa-edit me-1"></i>
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="btn btn-sm btn-outline-danger action-btn" 
                                                        onClick={() => setDeleteModal({ show: true, vendorId: vendor.vendorId, vendorName: vendor.vendorName })}
                                                        disabled={deletingId === vendor.vendorId}
                                                    >
                                                        <i className={`fas ${deletingId === vendor.vendorId ? 'fa-spinner fa-spin' : 'fa-trash-alt'} me-1`}></i>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-building fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                <h5 className="text-dark mb-2">No Vendors Found</h5>
                                                <p className="text-muted mb-3">
                                                    {searchTerm 
                                                        ? 'Try adjusting your search' 
                                                        : 'Get started by adding your first vendor'}
                                                </p>
                                                {!searchTerm && !showForm && (
                                                    <button 
                                                        className="btn btn-primary"
                                                        onClick={handleAddClick}
                                                    >
                                                        <i className="fas fa-plus me-2"></i>
                                                        Add Your First Vendor
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <style>{`
                .vendor-dashboard {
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

                /* Form Card Animation */
                .form-card {
                    animation: slideDown 0.3s ease;
                }

                .bg-gradient-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

                /* Vendor Icon */
                .vendor-icon {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 8px;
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

                .btn-outline-primary:hover:not(:disabled) {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-color: transparent;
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

                .skeleton-text {
                    height: 16px;
                    width: 80%;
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

                /* Alert Animation */
                .alert {
                    animation: slideDown 0.3s ease;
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

                .btn-primary:hover:not(:disabled) {
                    background: linear-gradient(135deg, #5568d3 0%, #65408b 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
                }

                .btn-primary:disabled {
                    opacity: 0.6;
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

                /* Email Link */
                .text-primary:hover {
                    text-decoration: underline !important;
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

                    .vendor-icon {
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
        </div>
    );
}
// import React, { useState, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import LicenseService from '../../service/LicenseService';

// export default function LicenseDashboard() {
//     const [licenses, setLicenses] = useState([]);
//     const [currentPage, setCurrentPage] = useState(0);
//     const [totalPages, setTotalPages] = useState(0);
//     const [filter, setFilter] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [success, setSuccess] = useState(null);
//     const navigate = useNavigate();

//     const fetchLicenses = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await LicenseService.getLicenses(currentPage, 10, filter);
//             setLicenses(response.data.content);
//             setTotalPages(response.data.totalPages);
//         } catch (err) {
//             setError(err.response?.data?.message || 'Failed to fetch licenses.');
//         }
//         setLoading(false);
//     }, [currentPage, filter]);

//     useEffect(() => {
//         fetchLicenses();
//     }, [fetchLicenses]);

//     const handleFilterChange = (e) => {
//         setFilter(e.target.value);
//         setCurrentPage(0);
//     };

//     const handlePageChange = (page) => {
//         setCurrentPage(page);
//     };

//     const handleRenew = async (licenseKey) => {
//         setSuccess(null);
//         setError(null);
//         try {
//             await LicenseService.renewLicense(licenseKey);
//             setSuccess(`License ${licenseKey} renewed successfully!`);
//             // Refresh the list to show the new expiry date
//             fetchLicenses();
//         } catch (err) {
//             setError(err.response?.data?.message || `Failed to renew license ${licenseKey}.`);
//         }
//     };

//     const formatDate = (dateString) => {
//         if (!dateString) return 'N/A';
//         const options = { year: 'numeric', month: 'short', day: 'numeric' };
//         return new Date(dateString).toLocaleDateString(undefined, options);
//     };

//     return (
//         <div className="container mt-4">
//             <div className="card shadow-sm">
//                 <div className="card-header d-flex justify-content-between align-items-center">
//                     <h4 className="mb-0">License List</h4>
//                 </div>
//                 <div className="card-body">
//                     <div className="row mb-3">
//                         <div className="col-md-6">
//                             <button className="btn btn-primary" onClick={() => navigate('/licenses/new')}>+ Add License</button>
//                         </div>
//                         <div className="col-md-6">
//                             <select className="form-select" value={filter} onChange={handleFilterChange}>
//                                 <option value="">All Licenses</option>
//                                 <option value="expiring_soon">Expiring Soon (90 days)</option>
//                             </select>
//                         </div>
//                     </div>

//                     {error && <div className="alert alert-danger">{error}</div>}
//                     {success && <div className="alert alert-success">{success}</div>}

//                     <div className="table-responsive">
//                         <table className="table table-striped table-hover">
//                             <thead className="table-dark">
//                                 <tr>
//                                     <th>License Key</th>
//                                     <th>Software</th>
//                                     <th>Validity</th>
//                                     <th>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading ? (
//                                     <tr><td colSpan="4" className="text-center">Loading...</td></tr>
//                                 ) : licenses.length > 0 ? (
//                                     licenses.map(license => (
//                                         <tr key={license.licenseKey}>
//                                             <td>{license.licenseKey}</td>
//                                             <td>{license.softwareName}</td>
//                                             <td>{`${formatDate(license.validFrom)} → ${formatDate(license.validTo)}`}</td>
//                                             <td>
//                                                                                                  <button onClick={() => navigate(`/licenses/details/${license.licenseKey}`)} className="btn btn-sm btn-outline-info me-2">View</button>
//                                                 <button className="btn btn-sm btn-outline-info me-1" onClick={() => navigate(`/licenses/${license.licenseKey}/assignments`)}>View Devices</button>
//                                                 <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => navigate(`/licenses/edit/${license.licenseKey}`)}>Edit</button>
//                                                 <button className="btn btn-sm btn-outline-warning" onClick={() => handleRenew(license.licenseKey)}>Renew</button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr><td colSpan="4" className="text-center">No licenses found.</td></tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//                 <div className="card-footer">
//                     <nav className="d-flex justify-content-center">
//                         <ul className="pagination">
//                             {[...Array(totalPages).keys()].map(page => (
//                                 <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
//                                     <button className="page-link" onClick={() => handlePageChange(page)}>{page + 1}</button>
//                                 </li>
//                             ))}
//                         </ul>
//                     </nav>
//                 </div>
//             </div>
//         </div>
//     );
// }


import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LicenseService from '../../service/LicenseService';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td className="pe-4">
          <div className="d-flex gap-2">
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        </td>
      </tr>
    ))}
  </>
);

export default function LicenseDashboard() {
    const [licenses, setLicenses] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [filter, setFilter] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [renewingKey, setRenewingKey] = useState(null);
    const navigate = useNavigate();

    const fetchLicenses = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await LicenseService.getLicenses(currentPage, 10, filter);
            setLicenses(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch licenses.');
        }
        setLoading(false);
    }, [currentPage, filter]);

    useEffect(() => {
        fetchLicenses();
    }, [fetchLicenses]);

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
        setCurrentPage(0);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleRenew = async (licenseKey) => {
        setSuccess(null);
        setError(null);
        setRenewingKey(licenseKey);
        try {
            await LicenseService.renewLicense(licenseKey);
            setSuccess(`License ${licenseKey} renewed successfully!`);
            fetchLicenses();
        } catch (err) {
            setError(err.response?.data?.message || `Failed to renew license ${licenseKey}.`);
        } finally {
            setRenewingKey(null);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const getExpiryStatus = (validTo) => {
        if (!validTo) return { status: 'unknown', color: 'secondary', days: null };
        const expiryDate = new Date(validTo);
        const today = new Date();
        const diffTime = expiryDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return { status: 'expired', color: 'danger', days: diffDays };
        if (diffDays <= 30) return { status: 'critical', color: 'danger', days: diffDays };
        if (diffDays <= 90) return { status: 'warning', color: 'warning', days: diffDays };
        return { status: 'active', color: 'success', days: diffDays };
    };

    const renderPagination = () => {
        const maxVisible = 5;
        let startPage = Math.max(0, currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages - 1, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(0, endPage - maxVisible + 1);
        }

        const pages = [];

        if (startPage > 0) {
            pages.push(
                <li key="first" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(0)}>
                        <i className="fas fa-angle-double-left"></i>
                    </button>
                </li>
            );
        }

        if (currentPage > 0) {
            pages.push(
                <li key="prev" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                        <i className="fas fa-angle-left"></i>
                    </button>
                </li>
            );
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => handlePageChange(i)}>
                        {i + 1}
                    </button>
                </li>
            );
        }

        if (currentPage < totalPages - 1) {
            pages.push(
                <li key="next" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                        <i className="fas fa-angle-right"></i>
                    </button>
                </li>
            );
        }

        if (endPage < totalPages - 1) {
            pages.push(
                <li key="last" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(totalPages - 1)}>
                        <i className="fas fa-angle-double-right"></i>
                    </button>
                </li>
            );
        }

        return pages;
    };

    return (
        <div className="license-dashboard container-fluid mt-4 px-4">
            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-id-card me-2 text-primary"></i>
                            License Management
                        </h1>
                        <p className="text-muted mb-0">
                            Manage and monitor all your software licenses
                        </p>
                    </div>
                    <button 
                        onClick={() => navigate('/licenses/new')} 
                        className="btn btn-primary btn-lg shadow-sm"
                    >
                        <i className="fas fa-plus-circle me-2"></i>
                        Add License
                    </button>
                </div>
            </div>

            {/* Filter Section */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body py-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-md-6">
                            <div className="filter-select-wrapper">
                                <label className="form-label text-muted small fw-semibold mb-2">
                                    <i className="fas fa-filter me-2"></i>Filter Licenses
                                </label>
                                <select 
                                    className="form-select form-select-lg" 
                                    value={filter} 
                                    onChange={handleFilterChange}
                                >
                                    <option value="">All Licenses</option>
                                    <option value="expiring_soon">⚠️ Expiring Soon (90 days)</option>
                                </select>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex justify-content-end align-items-center gap-2">
                                <button 
                                    className="btn btn-outline-secondary"
                                    onClick={fetchLicenses}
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

            {/* Alert Messages */}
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

            {success && (
                <div className="alert alert-success border-0 shadow-sm d-flex align-items-center mb-4 alert-dismissible fade show" role="alert">
                    <i className="fas fa-check-circle fa-lg me-3"></i>
                    <div className="flex-grow-1">
                        <strong>Success:</strong> {success}
                    </div>
                    <button 
                        type="button" 
                        className="btn-close" 
                        onClick={() => setSuccess(null)}
                    ></button>
                </div>
            )}

            {/* Main Table Card */}
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold">
                            <i className="fas fa-list me-2 text-primary"></i>
                            License List
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            Total: {licenses.length} license(s)
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 modern-table">
                            <thead>
                                <tr>
                                    <th className="ps-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">License Key</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Software</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Validity Period</span>
                                    </th>
                                    <th className="pe-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <LoadingSkeleton />
                                ) : licenses.length > 0 ? (
                                    licenses.map(license => {
                                        const expiryStatus = getExpiryStatus(license.validTo);
                                        return (
                                            <tr key={license.licenseKey} className="table-row-hover">
                                                <td className="ps-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="license-icon me-3">
                                                            <i className="fas fa-key"></i>
                                                        </div>
                                                        <div>
                                                            <div className="fw-semibold text-dark font-monospace">{license.licenseKey}</div>
                                                            <small className="text-muted">License Key</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-box-open text-muted me-2"></i>
                                                        <span className="fw-semibold text-dark">{license.softwareName}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div>
                                                        <div className="d-flex align-items-center mb-1">
                                                            <i className="fas fa-calendar-alt text-muted me-2" style={{ fontSize: '0.875rem' }}></i>
                                                            <span className="text-dark">
                                                                {formatDate(license.validFrom)} → {formatDate(license.validTo)}
                                                            </span>
                                                        </div>
                                                        <span className={`badge bg-${expiryStatus.color} bg-opacity-10 text-${expiryStatus.color} px-2 py-1`}>
                                                            <i className="fas fa-circle me-1" style={{ fontSize: '0.5rem' }}></i>
                                                            {expiryStatus.status === 'expired' 
                                                                ? 'Expired' 
                                                                : expiryStatus.status === 'critical' 
                                                                ? `Expires in ${expiryStatus.days} days` 
                                                                : expiryStatus.status === 'warning'
                                                                ? `${expiryStatus.days} days remaining`
                                                                : 'Active'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="pe-4 py-3">
                                                    <div className="d-flex gap-2 flex-wrap">
                                                        <button 
                                                            onClick={() => navigate(`/licenses/details/${license.licenseKey}`)} 
                                                            className="btn btn-sm btn-outline-info action-btn"
                                                        >
                                                            <i className="fas fa-eye me-1"></i>
                                                            View
                                                        </button>
                                                        <button 
                                                            className="btn btn-sm btn-outline-secondary action-btn" 
                                                            onClick={() => navigate(`/licenses/${license.licenseKey}/assignments`)}
                                                        >
                                                            <i className="fas fa-server me-1"></i>
                                                            Devices
                                                        </button>
                                                        <button 
                                                            className="btn btn-sm btn-outline-primary action-btn" 
                                                            onClick={() => navigate(`/licenses/edit/${license.licenseKey}`)}
                                                        >
                                                            <i className="fas fa-edit me-1"></i>
                                                            Edit
                                                        </button>
                                                        <button 
                                                            className="btn btn-sm btn-outline-warning action-btn" 
                                                            onClick={() => handleRenew(license.licenseKey)}
                                                            disabled={renewingKey === license.licenseKey}
                                                        >
                                                            <i className={`fas ${renewingKey === license.licenseKey ? 'fa-spinner fa-spin' : 'fa-sync-alt'} me-1`}></i>
                                                            Renew
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-id-card fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                <h5 className="text-dark mb-2">No Licenses Found</h5>
                                                <p className="text-muted mb-3">
                                                    {filter 
                                                        ? 'Try adjusting your filter' 
                                                        : 'Get started by adding your first license'}
                                                </p>
                                                {!filter && (
                                                    <button 
                                                        className="btn btn-primary"
                                                        onClick={() => navigate('/licenses/new')}
                                                    >
                                                        <i className="fas fa-plus me-2"></i>
                                                        Add Your First License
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

                {/* Pagination Footer */}
                {totalPages > 1 && (
                    <div className="card-footer bg-white border-0 py-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="text-muted small">
                                Showing page {currentPage + 1} of {totalPages}
                            </div>
                            <nav>
                                <ul className="pagination mb-0">
                                    {renderPagination()}
                                </ul>
                            </nav>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .license-dashboard {
                    background: #f8f9fa;
                    min-height: 100vh;
                }

                .page-header {
                    padding-bottom: 1rem;
                    border-bottom: 2px solid #e9ecef;
                }

                /* Filter Select */
                .filter-select-wrapper .form-select {
                    border: 2px solid #e9ecef;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }

                .filter-select-wrapper .form-select:focus {
                    border-color: #667eea;
                    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
                }

                /* License Icon */
                .license-icon {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.1rem;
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

                .btn-outline-info:hover {
                    background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
                    border-color: transparent;
                }

                .btn-outline-warning:hover:not(:disabled) {
                    background: linear-gradient(135deg, #ffc107 0%, #e0a800 100%);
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

                /* Alert Enhancements */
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

                /* Pagination */
                .pagination {
                    gap: 0.25rem;
                }

                .pagination .page-item .page-link {
                    border: 1px solid #e9ecef;
                    border-radius: 6px;
                    color: #495057;
                    font-weight: 500;
                    transition: all 0.2s ease;
                    min-width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .pagination .page-item.active .page-link {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-color: transparent;
                }

                .pagination .page-item:not(.active) .page-link:hover {
                    background: #f8f9fa;
                    border-color: #667eea;
                    color: #667eea;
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

                    .license-icon {
                        width: 36px;
                        height: 36px;
                        font-size: 1rem;
                    }
                }
            `}</style>
        </div>
    );
}

// import React, { useState, useEffect, useCallback } from 'react';
// import LicenseService from '../../service/LicenseService';
// import { useNavigate } from 'react-router-dom';

// export default function AlertsDashboard() {
//     const [licenses, setLicenses] = useState([]);
//     const [filterDays, setFilterDays] = useState(30);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     const fetchExpiringLicenses = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await LicenseService.getExpiringLicenses(filterDays);
//             setLicenses(response.data);
//         } catch (err) {
//             setError('Failed to load license alerts. Please try again.');
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }, [filterDays]);

//     useEffect(() => {
//         fetchExpiringLicenses();
//     }, [fetchExpiringLicenses]);

//     const getAlertIcon = (expiryDate) => {
//         const today = new Date();
//         const validTo = new Date(expiryDate);
//         const diffTime = validTo - today;
//         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//         if (diffDays <= 15) {
//             return '⚠️'; // High priority
//         }
//         if (diffDays <= 30) {
//             return '🟡'; // Medium priority
//         }
//         return '';
//     };

//     const handleSendReminder = () => {
//         // In a real app, you would call a backend service here.
//         alert('Reminder emails would be sent for the selected licenses!');
//     };

//     return (
//         <main className="container my-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h1 className="h3 mb-0 text-gray-800">License Expiration Alerts</h1>
//                 <div className="d-flex align-items-center">
//                     <label htmlFor="filter-days" className="form-label me-2 mb-0">Show expiring in:</label>
//                     <select
//                         id="filter-days"
//                         className="form-select w-auto"
//                         value={filterDays}
//                         onChange={(e) => setFilterDays(Number(e.target.value))}
//                     >
//                         <option value="15">Next 15 Days</option>
//                         <option value="30">Next 30 Days</option>
//                         <option value="60">Next 60 Days</option>
//                         <option value="90">Next 90 Days</option>
//                     </select>
//                 </div>
//             </div>

//             <div className="card shadow-sm">
//                 <div className="card-body p-0">
//                     <div className="table-responsive">
//                         <table className="table table-hover align-middle mb-0">
//                             <thead className="table-light">
//                                 <tr>
//                                     <th scope="col" className="ps-4">License Key</th>
//                                     <th>Software</th>
//                                     <th>Expiry Date</th>
//                                     <th className="text-center">Alert</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading ? (
//                                     <tr><td colSpan="4" className="text-center py-4">Loading...</td></tr>
//                                 ) : error ? (
//                                     <tr><td colSpan="4" className="text-center py-4 text-danger">{error}</td></tr>
//                                 ) : licenses.length > 0 ? (
//                                     licenses.map((license) => (
//                                         <tr key={license.licenseKey} style={{ cursor: 'pointer' }} onClick={() => navigate(`/licenses/edit/${license.licenseKey}`)}>
//                                             <td className="ps-4">{license.licenseKey}</td>
//                                             <td>{license.softwareName}</td>
//                                             <td>{new Date(license.validTo).toLocaleDateString()}</td>
//                                             <td className="text-center">{getAlertIcon(license.validTo)}</td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan="4" className="text-center py-4">No licenses are expiring in this period.</td>
//                                     </tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//                 <div className="card-footer text-end">
//                     <button className="btn btn-primary" onClick={handleSendReminder} disabled={licenses.length === 0}>
//                         Send Reminder Email
//                     </button>
//                 </div>
//             </div>
//         </main>
//     );
// }



import React, { useState, useEffect, useCallback } from 'react';
import LicenseService from '../../service/LicenseService';
import { useNavigate } from 'react-router-dom';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td className="text-center"><div className="skeleton skeleton-badge mx-auto"></div></td>
      </tr>
    ))}
  </>
);

export default function AlertsDashboard() {
    const [licenses, setLicenses] = useState([]);
    const [filterDays, setFilterDays] = useState(30);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const navigate = useNavigate();

    const fetchExpiringLicenses = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await LicenseService.getExpiringLicenses(filterDays);
            setLicenses(response.data);
        } catch (err) {
            setError('Failed to load license alerts. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [filterDays]);

    useEffect(() => {
        fetchExpiringLicenses();
    }, [fetchExpiringLicenses]);

    const getAlertIcon = (expiryDate) => {
        const today = new Date();
        const validTo = new Date(expiryDate);
        const diffTime = validTo - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 15) {
            return '⚠️';
        }
        if (diffDays <= 30) {
            return '🟡';
        }
        return '';
    };

    const getAlertDetails = (expiryDate) => {
        const today = new Date();
        const validTo = new Date(expiryDate);
        const diffTime = validTo - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) {
            return { 
                label: 'Expired', 
                color: 'danger', 
                icon: 'fa-times-circle',
                priority: 'Critical'
            };
        }
        if (diffDays <= 7) {
            return { 
                label: `${diffDays} day${diffDays !== 1 ? 's' : ''} left`, 
                color: 'danger', 
                icon: 'fa-exclamation-triangle',
                priority: 'Critical'
            };
        }
        if (diffDays <= 15) {
            return { 
                label: `${diffDays} days left`, 
                color: 'warning', 
                icon: 'fa-exclamation-circle',
                priority: 'High'
            };
        }
        if (diffDays <= 30) {
            return { 
                label: `${diffDays} days left`, 
                color: 'warning', 
                icon: 'fa-clock',
                priority: 'Medium'
            };
        }
        return { 
            label: `${diffDays} days left`, 
            color: 'info', 
            icon: 'fa-info-circle',
            priority: 'Low'
        };
    };

    const handleSendReminder = async () => {
        setSending(true);
        setSuccessMessage(null);
        setError(null);
        try {
            const licenseKeys = licenses.map(license => license.licenseKey);
            await LicenseService.sendExpirationReminders(licenseKeys);
            setSuccessMessage('Reminder emails have been sent successfully!');
        } catch (err) {
            setError('Failed to send reminder emails. Please check the console for details.');
            console.error("Failed to send reminders:", err);
        } finally {
            setSending(false);
        }
    };

    const getCriticalCount = () => {
        return licenses.filter(license => {
            const diffDays = Math.ceil((new Date(license.validTo) - new Date()) / (1000 * 60 * 60 * 24));
            return diffDays <= 15;
        }).length;
    };

    const getWarningCount = () => {
        return licenses.filter(license => {
            const diffDays = Math.ceil((new Date(license.validTo) - new Date()) / (1000 * 60 * 60 * 24));
            return diffDays > 15 && diffDays <= 30;
        }).length;
    };

    return (
        <main className="alerts-dashboard container-fluid mt-4 px-4">
            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-bell me-2 text-danger"></i>
                            License Expiration Alerts
                        </h1>
                        <p className="text-muted mb-0">
                            Monitor and manage upcoming license expirations
                        </p>
                    </div>
                    <button 
                        className="btn btn-outline-secondary"
                        onClick={fetchExpiringLicenses}
                        title="Refresh"
                    >
                        <i className="fas fa-sync-alt me-2"></i>
                        Refresh
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-danger bg-opacity-10 text-danger me-3">
                                    <i className="fas fa-exclamation-triangle"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Critical Alerts</div>
                                    <div className="h4 mb-0 fw-bold">{getCriticalCount()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-warning bg-opacity-10 text-warning me-3">
                                    <i className="fas fa-clock"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Warning Alerts</div>
                                    <div className="h4 mb-0 fw-bold">{getWarningCount()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-list"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Total Alerts</div>
                                    <div className="h4 mb-0 fw-bold">{licenses.length}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Section */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body py-3">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <i className="fas fa-filter text-muted me-3"></i>
                            <label htmlFor="filter-days" className="form-label mb-0 me-3 fw-semibold">
                                Show licenses expiring in:
                            </label>
                            <select
                                id="filter-days"
                                className="form-select form-select-lg w-auto"
                                value={filterDays}
                                onChange={(e) => setFilterDays(Number(e.target.value))}
                            >
                                <option value="15">Next 15 Days</option>
                                <option value="30">Next 30 Days</option>
                                <option value="60">Next 60 Days</option>
                                <option value="90">Next 90 Days</option>
                            </select>
                        </div>
                        <button 
                            className="btn btn-primary btn-lg shadow-sm" 
                            onClick={handleSendReminder} 
                            disabled={licenses.length === 0 || sending}
                        >
                            <i className={`fas ${sending ? 'fa-spinner fa-spin' : 'fa-paper-plane'} me-2`}></i>
                            {sending ? 'Sending...' : 'Send Reminder Emails'}
                        </button>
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

            {successMessage && (
                <div className="alert alert-success border-0 shadow-sm d-flex align-items-center mb-4 alert-dismissible fade show" role="alert">
                    <i className="fas fa-check-circle fa-lg me-3"></i>
                    <div className="flex-grow-1">
                        <strong>Success:</strong> {successMessage}
                    </div>
                    <button 
                        type="button" 
                        className="btn-close" 
                        onClick={() => setSuccessMessage(null)}
                    ></button>
                </div>
            )}

            {/* Main Table Card */}
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 py-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold">
                            <i className="fas fa-exclamation-triangle me-2 text-warning"></i>
                            Expiring Licenses
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            {licenses.length} license(s) expiring soon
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
                                        <span className="text-muted text-uppercase small fw-semibold">Expiry Date</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Priority</span>
                                    </th>
                                    <th className="pe-4 py-3 text-center">
                                        <span className="text-muted text-uppercase small fw-semibold">Alert</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <LoadingSkeleton />
                                ) : error && licenses.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-danger">
                                            <i className="fas fa-exclamation-circle fa-2x mb-2"></i>
                                            <div>{error}</div>
                                        </td>
                                    </tr>
                                ) : licenses.length > 0 ? (
                                    licenses.map((license) => {
                                        const alertDetails = getAlertDetails(license.validTo);
                                        return (
                                            <tr 
                                                key={license.licenseKey} 
                                                className="table-row-hover"
                                                onClick={() => navigate(`/licenses/edit/${license.licenseKey}`)}
                                            >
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
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-calendar-times text-muted me-2"></i>
                                                        <div>
                                                            <div className="text-dark fw-semibold">
                                                                {new Date(license.validTo).toLocaleDateString('en-US', { 
                                                                    month: 'short', 
                                                                    day: 'numeric', 
                                                                    year: 'numeric' 
                                                                })}
                                                            </div>
                                                            <small className={`text-${alertDetails.color}`}>
                                                                {alertDetails.label}
                                                            </small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <span className={`badge bg-${alertDetails.color} bg-opacity-10 text-${alertDetails.color} px-3 py-2`}>
                                                        <i className={`fas ${alertDetails.icon} me-1`}></i>
                                                        {alertDetails.priority}
                                                    </span>
                                                </td>
                                                <td className="pe-4 py-3 text-center">
                                                    <span className="alert-emoji" style={{ fontSize: '1.5rem' }}>
                                                        {getAlertIcon(license.validTo)}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-check-circle fa-3x text-success mb-3" style={{ opacity: 0.5 }}></i>
                                                <h5 className="text-dark mb-2">All Clear!</h5>
                                                <p className="text-muted mb-0">
                                                    No licenses are expiring in the next {filterDays} days.
                                                </p>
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
                .alerts-dashboard {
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

                /* Filter Select */
                .form-select {
                    border: 2px solid #e9ecef;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                    cursor: pointer;
                    min-width: 180px;
                }

                .form-select:focus {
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
                    cursor: pointer;
                }

                .modern-table tbody tr:hover {
                    background: #f8f9fc;
                    transform: scale(1.001);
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

                .skeleton-badge {
                    height: 24px;
                    width: 80px;
                    border-radius: 12px;
                }

                @keyframes loading {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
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
                    cursor: not-allowed;
                }

                /* Card Shadow */
                .shadow-sm {
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
                }

                /* Alert Emoji Animation */
                .alert-emoji {
                    display: inline-block;
                    animation: pulse 2s ease-in-out infinite;
                }

                @keyframes pulse {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.1);
                    }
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

                    .card-body .d-flex {
                        flex-direction: column;
                        gap: 1rem;
                    }

                    .form-select {
                        width: 100% !important;
                    }

                    .btn-primary {
                        width: 100%;
                    }

                    .license-icon {
                        width: 36px;
                        height: 36px;
                        font-size: 1rem;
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
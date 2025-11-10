// import React, { useState, useEffect, useCallback } from 'react';
// import AuditLogService from '../../service/AuditLogService';

// export default function AuditLogDashboard() {
//     const [logs, setLogs] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);

//     const fetchLogs = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await AuditLogService.getLogs(searchTerm);
//             setLogs(response.data);
//         } catch (err) {
//             setError('Failed to load audit logs.');
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }, [searchTerm]);

//     useEffect(() => {
//         fetchLogs();
//     }, [fetchLogs]);

//     const parseDetails = (details) => {
//         try {
//             const parsed = JSON.parse(details);
//             return parsed.status || details;
//         } catch (e) {
//             return details;
//         }
//     };

//     return (
//         <main className="container my-5">
//             <h1 className="h3 mb-4">Audit Logs</h1>
//             <div className="row mb-3">
//                 <div className="col-md-6">
//                     <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Search by License Key or Device ID..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                 </div>
//             </div>
//             <div className="card shadow-sm">
//                 <div className="card-body p-0">
//                     <div className="table-responsive">
//                         <table className="table table-hover mb-0">
//                             <thead className="table-light">
//                                 <tr>
//                                     <th>Action</th>
//                                     <th>Entity ID</th>
//                                     <th>Performed By</th>
//                                     <th>Date</th>
//                                     <th>Details</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading ? (
//                                     <tr><td colSpan="5" className="text-center py-4">Loading...</td></tr>
//                                 ) : error ? (
//                                     <tr><td colSpan="5" className="text-center py-4 text-danger">{error}</td></tr>
//                                 ) : logs.length > 0 ? (
//                                     logs.map(log => (
//                                         <tr key={log.logId}>
//                                             <td>{log.action}</td>
//                                             <td>{log.entityId}</td>
//                                             <td>{log.userEmail}</td>
//                                             <td>{new Date(log.timestamp).toLocaleString()}</td>
//                                             <td>{parseDetails(log.details)}</td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr><td colSpan="5" className="text-center py-4">No audit logs found.</td></tr>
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
import AuditLogService from '../../service/AuditLogService';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td><div className="skeleton skeleton-badge"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
      </tr>
    ))}
  </>
);

export default function AuditLogDashboard() {
    const [logs, setLogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await AuditLogService.getLogs(searchTerm);
            setLogs(response.data);
        } catch (err) {
            setError('Failed to load audit logs.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [searchTerm]);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    const parseDetails = (details) => {
        try {
            const parsed = JSON.parse(details);
            return parsed.status || details;
        } catch (e) {
            return details;
        }
    };

    const getActionIcon = (action) => {
        const actionLower = action?.toLowerCase() || '';
        if (actionLower.includes('create') || actionLower.includes('add')) return 'fa-plus-circle';
        if (actionLower.includes('update') || actionLower.includes('edit')) return 'fa-edit';
        if (actionLower.includes('delete') || actionLower.includes('remove')) return 'fa-trash-alt';
        if (actionLower.includes('assign')) return 'fa-link';
        if (actionLower.includes('unassign')) return 'fa-unlink';
        if (actionLower.includes('renew')) return 'fa-sync-alt';
        return 'fa-history';
    };

    const getActionColor = (action) => {
        const actionLower = action?.toLowerCase() || '';
        if (actionLower.includes('create') || actionLower.includes('add')) return 'success';
        if (actionLower.includes('update') || actionLower.includes('edit')) return 'primary';
        if (actionLower.includes('delete') || actionLower.includes('remove')) return 'danger';
        if (actionLower.includes('assign')) return 'info';
        if (actionLower.includes('unassign')) return 'warning';
        if (actionLower.includes('renew')) return 'success';
        return 'secondary';
    };

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
        if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
        
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getActionStats = () => {
        const creates = logs.filter(l => l.action?.toLowerCase().includes('create')).length;
        const updates = logs.filter(l => l.action?.toLowerCase().includes('update')).length;
        const deletes = logs.filter(l => l.action?.toLowerCase().includes('delete')).length;
        return { creates, updates, deletes };
    };

    const stats = getActionStats();

    return (
        <main className="audit-log-dashboard container-fluid mt-4 px-4">
            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-history me-2 text-primary"></i>
                            Audit Logs
                        </h1>
                        <p className="text-muted mb-0">
                            Track all system activities and changes
                        </p>
                    </div>
                    <button 
                        className="btn btn-outline-secondary"
                        onClick={fetchLogs}
                        title="Refresh Logs"
                    >
                        <i className="fas fa-sync-alt me-2"></i>
                        Refresh
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                <div className="col-md-3">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-clipboard-list"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Total Logs</div>
                                    <div className="h4 mb-0 fw-bold">{logs.length}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-success bg-opacity-10 text-success me-3">
                                    <i className="fas fa-plus-circle"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Creates</div>
                                    <div className="h4 mb-0 fw-bold">{stats.creates}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-info bg-opacity-10 text-info me-3">
                                    <i className="fas fa-edit"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Updates</div>
                                    <div className="h4 mb-0 fw-bold">{stats.updates}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-danger bg-opacity-10 text-danger me-3">
                                    <i className="fas fa-trash-alt"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Deletes</div>
                                    <div className="h4 mb-0 fw-bold">{stats.deletes}</div>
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
                                    placeholder="Search by License Key, Device ID, or User Email..."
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
                            <div className="d-flex justify-content-end gap-2">
                                {searchTerm && (
                                    <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                                        <i className="fas fa-filter me-1"></i>
                                        Filtering: {searchTerm}
                                    </span>
                                )}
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
                            Activity Timeline
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            {logs.length} log(s)
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 modern-table">
                            <thead>
                                <tr>
                                    <th className="ps-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Action</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Entity ID</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Performed By</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Date</span>
                                    </th>
                                    <th className="pe-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Details</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <LoadingSkeleton />
                                ) : error && logs.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-danger">
                                            <i className="fas fa-exclamation-circle fa-2x mb-2"></i>
                                            <div>{error}</div>
                                        </td>
                                    </tr>
                                ) : logs.length > 0 ? (
                                    logs.map(log => (
                                        <tr key={log.logId} className="table-row-hover">
                                            <td className="ps-4 py-3">
                                                <span className={`badge bg-${getActionColor(log.action)} bg-opacity-10 text-${getActionColor(log.action)} px-3 py-2`}>
                                                    <i className={`fas ${getActionIcon(log.action)} me-1`}></i>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="entity-icon me-2">
                                                        <i className="fas fa-fingerprint"></i>
                                                    </div>
                                                    <span className="font-monospace text-dark fw-semibold">{log.entityId}</span>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="user-avatar me-2">
                                                        <i className="fas fa-user"></i>
                                                    </div>
                                                    <span className="text-dark">{log.userEmail}</span>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div>
                                                    <div className="text-dark fw-semibold">
                                                        {new Date(log.timestamp).toLocaleString()}
                                                    </div>
                                                    <small className="text-muted">
                                                        {formatTimestamp(log.timestamp)}
                                                    </small>
                                                </div>
                                            </td>
                                            <td className="pe-4 py-3">
                                                <div className="details-box">
                                                    <i className="fas fa-info-circle text-muted me-2"></i>
                                                    <span className="text-dark">{parseDetails(log.details)}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-history fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                <h5 className="text-dark mb-2">No Audit Logs Found</h5>
                                                <p className="text-muted mb-0">
                                                    {searchTerm 
                                                        ? 'Try adjusting your search term' 
                                                        : 'No activity has been recorded yet'}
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
                .audit-log-dashboard {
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

                /* Entity Icon */
                .entity-icon {
                    width: 28px;
                    height: 28px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 6px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 0.75rem;
                }

                /* User Avatar */
                .user-avatar {
                    width: 32px;
                    height: 32px;
                    background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 0.875rem;
                }

                /* Details Box */
                .details-box {
                    background: #f8f9fa;
                    padding: 0.5rem 0.75rem;
                    border-radius: 6px;
                    border-left: 3px solid #667eea;
                    font-size: 0.875rem;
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
                    height: 28px;
                    width: 100px;
                    border-radius: 14px;
                }

                @keyframes loading {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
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

                    .entity-icon {
                        width: 24px;
                        height: 24px;
                        font-size: 0.7rem;
                    }

                    .user-avatar {
                        width: 28px;
                        height: 28px;
                        font-size: 0.75rem;
                    }

                    .stats-icon {
                        width: 48px;
                        height: 48px;
                        font-size: 1.25rem;
                    }

                    .details-box {
                        font-size: 0.8rem;
                        padding: 0.375rem 0.5rem;
                    }
                }
            `}</style>
        </main>
    );
}
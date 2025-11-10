// import React, { useState, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import DeviceService from '../../service/DeviceService';
//  import BulkUploadModal from './BulkUploadModal'; // Import the new modal component

// export default function DeviceDashboard() {
//     const [devices, setDevices] = useState([]);
//     const [search, setSearch] = useState('');
//     const [showDecommissioned, setShowDecommissioned] = useState(false);
//     const [page, setPage] = useState(0);
//     const [totalPages, setTotalPages] = useState(0);
//     const [showUploadModal, setShowUploadModal] = useState(false); // State for the modal
//     const [loading, setLoading] = useState(false);
//     const [deletingId, setDeletingId] = useState(null); // To track which device is being deleted
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     const fetchDevices = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await DeviceService.getDevices(page, 10, search); // Fetch 10 devices per page
//             setDevices(response.data.content);
//             setTotalPages(response.data.totalPages);
//         } catch (err) {
//             setError('Failed to fetch devices. Please try again.');
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }, [search, page]);

//     useEffect(() => {
//         fetchDevices();
//     }, [fetchDevices]);

//     const filteredDevices = devices.filter(device => {
//         if (showDecommissioned) return true;
//         return device.status !== 'DECOMMISSIONED';
//     });

//     const handleDelete = async (deviceId) => {
//         // The window.confirm prompt is removed as requested.
//         setDeletingId(deviceId); // Disable button to prevent multiple clicks
//         try {
//             await DeviceService.deleteDevice(deviceId);
//             // Refresh the device list to reflect the deletion
//             fetchDevices();
//         } catch (err) {
//             alert(`Failed to delete device: ${err.response?.data?.message || err.message}`);
//             console.error("Delete error:", err);
//         } finally {
//             setDeletingId(null); // Re-enable button
//         }
//     };

//     const handleSearchChange = (e) => {
//         setSearch(e.target.value);
//         setPage(0); // Reset to the first page on a new search
//     };

//     const handlePageChange = (newPage) => {
//         if (newPage >= 0 && newPage < totalPages) {
//             setPage(newPage);
//         }
//     };

//     return (
//         <main className="container my-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h1 className="h3 mb-0 text-gray-800">Device Management</h1>
//                  <div className="d-flex gap-2">
//                      <button onClick={() => setShowUploadModal(true)} className="btn btn-success">
//                          <i className="fas fa-upload me-2"></i>Bulk Upload
//                      </button>
//                      <button onClick={() => navigate('/devices/new')} className="btn btn-primary">
//                          <i className="fas fa-plus me-2"></i>Add New Device
//                      </button>
//                  </div>
//             </div>

//             <div className="row mb-3">
//                 <div className="col-md-6">
//                     <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Search by Device ID, IP, or Location..."
//                         value={search}
//                         onChange={handleSearchChange}
//                     />
//                 </div>
//             </div>
//             <div className="form-check mb-3">
//                 <input
//                     className="form-check-input"
//                     type="checkbox"
//                     checked={showDecommissioned}
//                     onChange={(e) => setShowDecommissioned(e.target.checked)}
//                     id="showDecommissionedCheck" />
//                 <label className="form-check-label" htmlFor="showDecommissionedCheck">
//                     Show Decommissioned Devices
//                 </label>
//             </div>

//             <div className="card shadow-sm">
//                 <div className="card-body p-0">
//                     <div className="table-responsive">
//                         <table className="table table-hover align-middle mb-0">
//                             <thead className="table-light">
//                                 <tr>
//                                     <th scope="col" className="ps-4">Device ID</th>
//                                     <th>IP Address</th>
//                                     <th>Status</th>
//                                     <th>Type</th>
//                                     <th>Location</th>
//                                     <th className="pe-4 text-end">Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading && devices.length === 0 ? (
//                                     <tr><td colSpan="6" className="text-center py-4">Loading...</td></tr>
//                                 ) : error ? (
//                                     <tr><td colSpan="6" className="text-center py-4 text-danger">{error}</td></tr>
//                                 ) : filteredDevices.length > 0 ? (
//                                     filteredDevices.map((device) => (
//                                         <tr key={device.deviceId}>
//                                             <td className="ps-4">{device.deviceId}</td>
//                                             <td>{device.ipAddress}</td>
//                                             <td><span className={`badge ${device.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'}`}>{device.status}</span></td>
//                                             <td>{device.type}</td>
//                                             <td>{device.location}</td>
//                                             <td className="pe-4 text-end">
//                                                 <button onClick={() => navigate(`/devicesdetail/${device.deviceId}`)} className="btn btn-sm btn-outline-info me-2">View</button>
//                                                 <button onClick={() => navigate(`/devices/edit/${device.deviceId}`)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
//                                                 <button
//                                                     onClick={() => handleDelete(device.deviceId)}
//                                                     className="btn btn-sm btn-outline-danger"
//                                                     disabled={deletingId === device.deviceId}
//                                                 >
//                                                     {deletingId === device.deviceId ? 'Deleting...' : 'Delete'}
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr><td colSpan="6" className="text-center py-4">No devices found.</td></tr>
//                                 )}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//                 {totalPages > 1 && (
//                     <div className="card-footer d-flex justify-content-center">
//                         <nav aria-label="Page navigation">
//                             <ul className="pagination mb-0">
//                                 <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
//                                     <button className="page-link" onClick={() => handlePageChange(page - 1)}>Previous</button>
//                                 </li>
//                                 {[...Array(totalPages).keys()].map(num => (
//                                     <li key={num} className={`page-item ${page === num ? 'active' : ''}`}>
//                                         <button className="page-link" onClick={() => handlePageChange(num)}>{num + 1}</button>
//                                     </li>
//                                 ))}
//                                 <li className={`page-item ${page === totalPages - 1 ? 'disabled' : ''}`}>
//                                     <button className="page-link" onClick={() => handlePageChange(page + 1)}>Next</button>
//                                 </li>
//                             </ul>
//                         </nav>
//                     </div>
//                 )}
//             </div>

//             <BulkUploadModal
//                 show={showUploadModal}
//                 onClose={() => setShowUploadModal(false)}
//                 onUploadSuccess={fetchDevices} // Refresh the dashboard on successful upload
//             />
//         </main>
//     );
// }



import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import DeviceService from '../../service/DeviceService';
import BulkUploadModal from './BulkUploadModal';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-badge"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td className="pe-4">
          <div className="d-flex justify-content-end gap-2">
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
            <div className="skeleton skeleton-button"></div>
          </div>
        </td>
      </tr>
    ))}
  </>
);

const DeleteConfirmModal = ({ show, onClose, onConfirm, deviceId, isDeleting }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header-custom">
          <div className="modal-icon-danger">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h5 className="modal-title">Delete Device</h5>
        </div>
        <div className="modal-body-custom">
          <p className="text-muted mb-0">
            Are you sure you want to delete device <strong>{deviceId}</strong>? This action cannot be undone.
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

export default function DeviceDashboard() {
    const [devices, setDevices] = useState([]);
    const [search, setSearch] = useState('');
    const [showDecommissioned, setShowDecommissioned] = useState(false);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [deleteModal, setDeleteModal] = useState({ show: false, deviceId: null });
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const fetchDevices = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await DeviceService.getDevices(page, 10, search);
            setDevices(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            setError('Failed to fetch devices. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        fetchDevices();
    }, [fetchDevices]);

    const filteredDevices = devices.filter(device => {
        if (showDecommissioned) return true;
        return device.status !== 'DECOMMISSIONED';
    });

    const handleDelete = async () => {
        setDeletingId(deleteModal.deviceId);
        try {
            await DeviceService.deleteDevice(deleteModal.deviceId);
            setDeleteModal({ show: false, deviceId: null });
            fetchDevices();
        } catch (err) {
            setError(`Failed to delete device: ${err.response?.data?.message || err.message}`);
            console.error("Delete error:", err);
            setDeleteModal({ show: false, deviceId: null });
        } finally {
            setDeletingId(null);
        }
    };

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPage(0);
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 0 && newPage < totalPages) {
            setPage(newPage);
        }
    };

    const getDeviceIcon = (type) => {
        const icons = {
            'LAPTOP': 'fa-laptop',
            'DESKTOP': 'fa-desktop',
            'SERVER': 'fa-server',
            'MOBILE': 'fa-mobile-alt',
            'TABLET': 'fa-tablet-alt',
            'DEFAULT': 'fa-computer'
        };
        return icons[type?.toUpperCase()] || icons.DEFAULT;
    };

    const getStatusColor = (status) => {
        const colors = {
            'ACTIVE': 'success',
            'INACTIVE': 'secondary',
            'MAINTENANCE': 'warning',
            'OFFLINE': 'danger',
            'DECOMMISSIONED': 'dark'
        };
        return colors[status?.toUpperCase()] || 'secondary';
    };

    const renderPagination = () => {
        const maxVisible = 5;
        let startPage = Math.max(0, page - Math.floor(maxVisible / 2));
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

        if (page > 0) {
            pages.push(
                <li key="prev" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(page - 1)}>
                        <i className="fas fa-angle-left"></i>
                    </button>
                </li>
            );
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <li key={i} className={`page-item ${page === i ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => handlePageChange(i)}>
                        {i + 1}
                    </button>
                </li>
            );
        }

        if (page < totalPages - 1) {
            pages.push(
                <li key="next" className="page-item">
                    <button className="page-link" onClick={() => handlePageChange(page + 1)}>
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
        <main className="device-dashboard container-fluid mt-4 px-4">
            <DeleteConfirmModal 
                show={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, deviceId: null })}
                onConfirm={handleDelete}
                deviceId={deleteModal.deviceId}
                isDeleting={deletingId === deleteModal.deviceId}
            />

            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-server me-2 text-primary"></i>
                            Device Management
                        </h1>
                        <p className="text-muted mb-0">
                            Manage and monitor all your devices
                        </p>
                    </div>
                    <div className="d-flex gap-2">
                        <button 
                            onClick={() => setShowUploadModal(true)} 
                            className="btn btn-success btn-lg shadow-sm"
                        >
                            <i className="fas fa-upload me-2"></i>
                            Bulk Upload
                        </button>
                        <button 
                            onClick={() => navigate('/devices/new')} 
                            className="btn btn-primary btn-lg shadow-sm"
                        >
                            <i className="fas fa-plus-circle me-2"></i>
                            Add Device
                        </button>
                    </div>
                </div>
            </div>

            {/* Search and Filter Section */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body py-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-md-6">
                            <div className="input-group search-box">
                                <span className="input-group-text bg-white border-end-0">
                                    <i className="fas fa-search text-muted"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control border-start-0 ps-0"
                                    placeholder="Search by Device ID, IP Address, or Location..."
                                    value={search}
                                    onChange={handleSearchChange}
                                />
                                {search && (
                                    <button 
                                        className="btn btn-link text-muted"
                                        onClick={() => setSearch('')}
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex justify-content-end align-items-center gap-3">
                                <div className="form-check form-switch">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        checked={showDecommissioned}
                                        onChange={(e) => setShowDecommissioned(e.target.checked)}
                                        id="showDecommissionedCheck"
                                    />
                                    <label className="form-check-label fw-semibold text-muted" htmlFor="showDecommissionedCheck">
                                        Show Decommissioned
                                    </label>
                                </div>
                                <button 
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={fetchDevices}
                                    title="Refresh"
                                >
                                    <i className="fas fa-sync-alt"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Error Alert */}
            {error && (
                <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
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
                            Device List
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            Total: {filteredDevices.length} device(s)
                        </span>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 modern-table">
                            <thead>
                                <tr>
                                    <th className="ps-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Device</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">IP Address</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Status</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Type</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Location</span>
                                    </th>
                                    <th className="pe-4 py-3 text-end">
                                        <span className="text-muted text-uppercase small fw-semibold">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading && devices.length === 0 ? (
                                    <LoadingSkeleton />
                                ) : filteredDevices.length > 0 ? (
                                    filteredDevices.map((device) => (
                                        <tr key={device.deviceId} className="table-row-hover">
                                            <td className="ps-4 py-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="device-icon me-3">
                                                        <i className={`fas ${getDeviceIcon(device.type)}`}></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold text-dark">{device.deviceId}</div>
                                                        <small className="text-muted">ID: {device.deviceId}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <i className="fas fa-network-wired text-muted me-2" style={{ fontSize: '0.875rem' }}></i>
                                                    <span className="text-dark font-monospace small">{device.ipAddress}</span>
                                                </div>
                                            </td>
                                            <td className="py-3">
                                                <span className={`badge bg-${getStatusColor(device.status)} bg-opacity-10 text-${getStatusColor(device.status)} px-3 py-2`}>
                                                    <i className="fas fa-circle me-1" style={{ fontSize: '0.5rem' }}></i>
                                                    {device.status}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <span className="badge bg-light text-dark border px-3 py-2">
                                                    {device.type}
                                                </span>
                                            </td>
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <i className="fas fa-map-marker-alt text-muted me-2"></i>
                                                    <span className="text-dark">{device.location}</span>
                                                </div>
                                            </td>
                                            <td className="pe-4 py-3">
                                                <div className="d-flex justify-content-end gap-2">
                                                    <button 
                                                        onClick={() => navigate(`/devicesdetail/${device.deviceId}`)}
                                                        className="btn btn-sm btn-outline-info action-btn"
                                                    >
                                                        <i className="fas fa-eye me-1"></i>
                                                        View
                                                    </button>
                                                    <button 
                                                        onClick={() => navigate(`/devices/edit/${device.deviceId}`)}
                                                        className="btn btn-sm btn-outline-primary action-btn"
                                                    >
                                                        <i className="fas fa-edit me-1"></i>
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteModal({ show: true, deviceId: device.deviceId })}
                                                        className="btn btn-sm btn-outline-danger action-btn"
                                                        disabled={deletingId === device.deviceId}
                                                    >
                                                        <i className={`fas ${deletingId === device.deviceId ? 'fa-spinner fa-spin' : 'fa-trash-alt'} me-1`}></i>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-server fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                <h5 className="text-dark mb-2">No Devices Found</h5>
                                                <p className="text-muted mb-3">
                                                    {search || !showDecommissioned 
                                                        ? 'Try adjusting your search or filters' 
                                                        : 'Get started by adding your first device'}
                                                </p>
                                                {!search && (
                                                    <button 
                                                        className="btn btn-primary"
                                                        onClick={() => navigate('/devices/new')}
                                                    >
                                                        <i className="fas fa-plus me-2"></i>
                                                        Add Your First Device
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
                                Showing page {page + 1} of {totalPages}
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

            <BulkUploadModal
                show={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                onUploadSuccess={fetchDevices}
            />

            <style>{`
                .device-dashboard {
                    background: #f8f9fa;
                    min-height: 100vh;
                }

                .page-header {
                    padding-bottom: 1rem;
                    border-bottom: 2px solid #e9ecef;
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

                /* Form Switch Enhancement */
                .form-check-input:checked {
                    background-color: #667eea;
                    border-color: #667eea;
                }

                .form-check-input:focus {
                    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
                }

                /* Device Icon */
                .device-icon {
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
                    width: 80px;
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

                .btn-success {
                    background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
                    border: none;
                }

                .btn-success:hover {
                    background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(46, 204, 113, 0.4);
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
                        width: auto;
                        padding: 0.25rem 0.5rem;
                        font-size: 0.8rem;
                    }

                    .device-icon {
                        width: 36px;
                        height: 36px;
                        font-size: 1rem;
                    }
                }
            `}</style>
        </main>
    );
}
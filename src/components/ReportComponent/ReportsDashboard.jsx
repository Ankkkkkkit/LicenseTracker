// import React, { useState, useEffect, useCallback } from 'react';
// import { CSVLink } from 'react-csv';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';
// import ReportService from '../../service/ReportService';
// import VendorService from '../../service/VendorService';

// export default function ReportsDashboard() {
//     const [reportData, setReportData] = useState([]);
//     const [filters, setFilters] = useState({ vendorId: '', softwareName: '', location: '' });
//     const [vendors, setVendors] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);

//     // Fetch vendors for the filter dropdown on initial component mount
//     useEffect(() => {
//         VendorService.getAllVendors()
//             .then(response => setVendors(response.data))
//             .catch(err => console.error("Failed to load vendors", err));
//     }, []);

//     // Function to fetch report data based on the current filters
//     const fetchReportData = useCallback(async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await ReportService.generateReport(filters);
//             setReportData(response.data);
//         } catch (err) {
//             setError('Failed to generate report. Please try again.');
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     }, [filters]);

//     // Trigger the data fetch whenever the filters change
//     useEffect(() => {
//         fetchReportData();
//     }, [fetchReportData]);

//     // Handler for updating filter state when user interacts with form inputs
//     const handleFilterChange = (e) => {
//         const { name, value } = e.target;
//         setFilters(prev => ({ ...prev, [name]: value }));
//     };

//     // Handler for exporting the current report data to a PDF file
//     const handleExportPDF = () => {
//         const doc = new jsPDF();
//         doc.text("License Report", 14, 16);
//         autoTable(doc, {
//             head: [['License Key', 'Device ID', 'Software', 'Vendor', 'Location', 'Expiry Date']],
//             body: reportData.map(item => [
//                 item.licenseKey,
//                 item.deviceId,
//                 item.softwareName,
//                 item.vendorName,
//                 item.deviceLocation,
//                 new Date(item.expiryDate).toLocaleDateString()
//             ]),
//         });
//         doc.save('license_report.pdf');
//     };

//     // Configuration for the CSV export headers
//     const csvHeaders = [
//         { label: "License Key", key: "licenseKey" },
//         { label: "Device ID", key: "deviceId" },
//         { label: "Software Name", key: "softwareName" },
//         { label: "Vendor Name", key: "vendorName" },
//         { label: "Device Location", key: "deviceLocation" },
//         { label: "Expiry Date", key: "expiryDate" },
//     ];

//     return (
//         <main className="container my-5">
//             <h1 className="h3 mb-4 text-gray-800">Reports & Export</h1>

//             <div className="card shadow-sm mb-4">
//                 <div className="card-header">Filters & Actions</div>
//                 <div className="card-body">
//                     <div className="row g-3 align-items-end">
//                         {/* Filter Inputs */}
//                         <div className="col-md-3">
//                             <label htmlFor="vendorId" className="form-label">Vendor</label>
//                             <select id="vendorId" name="vendorId" className="form-select" value={filters.vendorId} onChange={handleFilterChange}>
//                                 <option value="">All Vendors</option>
//                                 {vendors.map(v => <option key={v.vendorId} value={v.vendorId}>{v.vendorName}</option>)}
//                             </select>
//                         </div>
//                         <div className="col-md-3">
//                             <label htmlFor="softwareName" className="form-label">Software</label>
//                             <input type="text" id="softwareName" name="softwareName" className="form-control" value={filters.softwareName} onChange={handleFilterChange} placeholder="e.g., PAN Threat" />
//                         </div>
//                         <div className="col-md-3">
//                             <label htmlFor="location" className="form-label">Location</label>
//                             <input type="text" id="location" name="location" className="form-control" value={filters.location} onChange={handleFilterChange} placeholder="e.g., BLR" />
//                         </div>

//                         {/* Export Buttons */}
//                         <div className="col-md-3 d-flex justify-content-end">
//                             <CSVLink
//                                 data={reportData}
//                                 headers={csvHeaders}
//                                 filename={"license_report.csv"}
//                                 className="btn btn-success me-2"
//                                 target="_blank"
//                             >
//                                 Export as CSV
//                             </CSVLink>
//                             <button onClick={handleExportPDF} className="btn btn-danger">
//                                 Export as PDF
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div className="card shadow-sm">
//                 <div className="card-body p-0">
//                     <div className="table-responsive">
//                         <table className="table table-hover align-middle mb-0">
//                             <thead className="table-light">
//                                 <tr>
//                                     <th scope="col" className="ps-4">License Key</th>
//                                     <th>Device ID</th>
//                                     <th>Software</th>
//                                     <th>Vendor</th>
//                                     <th>Location</th>
//                                     <th>Expiry Date</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {loading ? (
//                                     <tr><td colSpan="6" className="text-center py-4">Loading report...</td></tr>
//                                 ) : error ? (
//                                     <tr><td colSpan="6" className="text-center py-4 text-danger">{error}</td></tr>
//                                 ) : reportData.length > 0 ? (
//                                     reportData.map((item, index) => (
//                                         <tr key={`${item.licenseKey}-${item.deviceId}-${index}`}>
//                                             <td className="ps-4">{item.licenseKey}</td>
//                                             <td>{item.deviceId}</td>
//                                             <td>{item.softwareName}</td>
//                                             <td>{item.vendorName}</td>
//                                             <td>{item.deviceLocation}</td>
//                                             <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
//                                         </tr>
//                                     ))
//                                 ) : (
//                                     <tr>
//                                         <td colSpan="6" className="text-center py-4">No data found for the selected filters.</td>
//                                     </tr>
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
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import ReportService from '../../service/ReportService';
import VendorService from '../../service/VendorService';

const LoadingSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5].map(i => (
      <tr key={i}>
        <td className="ps-4"><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td><div className="skeleton skeleton-text"></div></td>
        <td className="pe-4"><div className="skeleton skeleton-text"></div></td>
      </tr>
    ))}
  </>
);

export default function ReportsDashboard() {
    const [reportData, setReportData] = useState([]);
    const [filters, setFilters] = useState({ vendorId: '', softwareName: '', location: '' });
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        VendorService.getAllVendors()
            .then(response => setVendors(response.data))
            .catch(err => console.error("Failed to load vendors", err));
    }, []);

    const fetchReportData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await ReportService.generateReport(filters);
            setReportData(response.data);
        } catch (err) {
            setError('Failed to generate report. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchReportData();
    }, [fetchReportData]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleExportPDF = () => {
        const doc = new jsPDF();
        doc.text("License Report", 14, 16);
        autoTable(doc, {
            head: [['License Key', 'Device ID', 'Software', 'Vendor', 'Location', 'Expiry Date']],
            body: reportData.map(item => [
                item.licenseKey,
                item.deviceId,
                item.softwareName,
                item.vendorName,
                item.deviceLocation,
                new Date(item.expiryDate).toLocaleDateString()
            ]),
        });
        doc.save('license_report.pdf');
    };

    const csvHeaders = [
        { label: "License Key", key: "licenseKey" },
        { label: "Device ID", key: "deviceId" },
        { label: "Software Name", key: "softwareName" },
        { label: "Vendor Name", key: "vendorName" },
        { label: "Device Location", key: "deviceLocation" },
        { label: "Expiry Date", key: "expiryDate" },
    ];

    const handleClearFilters = () => {
        setFilters({ vendorId: '', softwareName: '', location: '' });
    };

    const hasActiveFilters = filters.vendorId || filters.softwareName || filters.location;

    const getExpiryStatus = (expiryDate) => {
        const today = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return { color: 'danger', label: 'Expired' };
        if (diffDays <= 30) return { color: 'danger', label: 'Critical' };
        if (diffDays <= 90) return { color: 'warning', label: 'Warning' };
        return { color: 'success', label: 'Active' };
    };

    return (
        <main className="reports-dashboard container-fluid mt-4 px-4">
            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <h1 className="h3 mb-1 fw-bold text-dark">
                            <i className="fas fa-chart-bar me-2 text-primary"></i>
                            Reports & Analytics
                        </h1>
                        <p className="text-muted mb-0">
                            Generate and export license reports with custom filters
                        </p>
                    </div>
                    <button 
                        className="btn btn-outline-secondary"
                        onClick={fetchReportData}
                        title="Refresh Report"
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
                                <div className="stats-icon bg-primary bg-opacity-10 text-primary me-3">
                                    <i className="fas fa-file-alt"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Total Records</div>
                                    <div className="h4 mb-0 fw-bold">{reportData.length}</div>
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
                                    <i className="fas fa-download"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Export Formats</div>
                                    <div className="h4 mb-0 fw-bold">CSV & PDF</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="stats-icon bg-info bg-opacity-10 text-info me-3">
                                    <i className="fas fa-filter"></i>
                                </div>
                                <div>
                                    <div className="text-muted small mb-1">Active Filters</div>
                                    <div className="h4 mb-0 fw-bold">
                                        {hasActiveFilters ? 
                                            [filters.vendorId && 'Vendor', filters.softwareName && 'Software', filters.location && 'Location'].filter(Boolean).length 
                                            : 'None'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters Card */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-header bg-gradient-primary text-white py-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">
                            <i className="fas fa-sliders-h me-2"></i>
                            Filters & Export Options
                        </h5>
                        {hasActiveFilters && (
                            <button 
                                className="btn btn-sm btn-light"
                                onClick={handleClearFilters}
                            >
                                <i className="fas fa-times me-1"></i>
                                Clear Filters
                            </button>
                        )}
                    </div>
                </div>
                <div className="card-body p-4">
                    <div className="row g-4 align-items-end">
                        {/* Filter Inputs */}
                        <div className="col-md-3">
                            <label htmlFor="vendorId" className="form-label fw-semibold mb-2">
                                <i className="fas fa-building text-primary me-2"></i>
                                Vendor
                            </label>
                            <select 
                                id="vendorId" 
                                name="vendorId" 
                                className="form-select form-select-lg custom-select" 
                                value={filters.vendorId} 
                                onChange={handleFilterChange}
                            >
                                <option value="">All Vendors</option>
                                {vendors.map(v => <option key={v.vendorId} value={v.vendorId}>{v.vendorName}</option>)}
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="softwareName" className="form-label fw-semibold mb-2">
                                <i className="fas fa-box-open text-success me-2"></i>
                                Software
                            </label>
                            <input 
                                type="text" 
                                id="softwareName" 
                                name="softwareName" 
                                className="form-control form-control-lg custom-input" 
                                value={filters.softwareName} 
                                onChange={handleFilterChange} 
                                placeholder="e.g., PAN Threat" 
                            />
                        </div>
                        <div className="col-md-3">
                            <label htmlFor="location" className="form-label fw-semibold mb-2">
                                <i className="fas fa-map-marker-alt text-danger me-2"></i>
                                Location
                            </label>
                            <input 
                                type="text" 
                                id="location" 
                                name="location" 
                                className="form-control form-control-lg custom-input" 
                                value={filters.location} 
                                onChange={handleFilterChange} 
                                placeholder="e.g., BLR" 
                            />
                        </div>

                        {/* Export Buttons */}
                        <div className="col-md-3">
                            <label className="form-label fw-semibold mb-2 d-block">
                                <i className="fas fa-download text-info me-2"></i>
                                Export Report
                            </label>
                            <div className="d-flex gap-2">
                                <CSVLink
                                    data={reportData}
                                    headers={csvHeaders}
                                    filename={"license_report.csv"}
                                    className="btn btn-success btn-lg flex-fill export-btn"
                                    target="_blank"
                                >
                                    <i className="fas fa-file-csv me-2"></i>
                                    CSV
                                </CSVLink>
                                <button 
                                    onClick={handleExportPDF} 
                                    className="btn btn-danger btn-lg flex-fill export-btn"
                                >
                                    <i className="fas fa-file-pdf me-2"></i>
                                    PDF
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                        <div className="active-filters mt-4">
                            <div className="d-flex align-items-center flex-wrap gap-2">
                                <span className="text-muted small fw-semibold">Active Filters:</span>
                                {filters.vendorId && (
                                    <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                                        <i className="fas fa-building me-1"></i>
                                        Vendor: {vendors.find(v => v.vendorId === parseInt(filters.vendorId))?.vendorName}
                                    </span>
                                )}
                                {filters.softwareName && (
                                    <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                                        <i className="fas fa-box-open me-1"></i>
                                        Software: {filters.softwareName}
                                    </span>
                                )}
                                {filters.location && (
                                    <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2">
                                        <i className="fas fa-map-marker-alt me-1"></i>
                                        Location: {filters.location}
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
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
                            <i className="fas fa-table me-2 text-primary"></i>
                            Report Data
                        </h5>
                        <span className="badge bg-light text-dark px-3 py-2">
                            {reportData.length} record(s)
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
                                        <span className="text-muted text-uppercase small fw-semibold">Device ID</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Software</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Vendor</span>
                                    </th>
                                    <th className="py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Location</span>
                                    </th>
                                    <th className="pe-4 py-3">
                                        <span className="text-muted text-uppercase small fw-semibold">Expiry Date</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <LoadingSkeleton />
                                ) : error && reportData.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-danger">
                                            <i className="fas fa-exclamation-circle fa-2x mb-2"></i>
                                            <div>{error}</div>
                                        </td>
                                    </tr>
                                ) : reportData.length > 0 ? (
                                    reportData.map((item, index) => {
                                        const expiryStatus = getExpiryStatus(item.expiryDate);
                                        return (
                                            <tr key={`${item.licenseKey}-${item.deviceId}-${index}`} className="table-row-hover">
                                                <td className="ps-4 py-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="license-icon me-3">
                                                            <i className="fas fa-key"></i>
                                                        </div>
                                                        <span className="font-monospace fw-semibold text-dark">{item.licenseKey}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-server text-muted me-2"></i>
                                                        <span className="text-dark">{item.deviceId}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-box-open text-muted me-2"></i>
                                                        <span className="fw-semibold text-dark">{item.softwareName}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-building text-muted me-2"></i>
                                                        <span className="text-dark">{item.vendorName}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3">
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-map-marker-alt text-muted me-2"></i>
                                                        <span className="text-dark">{item.deviceLocation}</span>
                                                    </div>
                                                </td>
                                                <td className="pe-4 py-3">
                                                    <div>
                                                        <div className="text-dark fw-semibold">
                                                            {new Date(item.expiryDate).toLocaleDateString('en-US', { 
                                                                month: 'short', 
                                                                day: 'numeric', 
                                                                year: 'numeric' 
                                                            })}
                                                        </div>
                                                        <span className={`badge bg-${expiryStatus.color} bg-opacity-10 text-${expiryStatus.color} px-2 py-1 mt-1`}>
                                                            {expiryStatus.label}
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5">
                                            <div className="empty-state">
                                                <i className="fas fa-file-alt fa-3x text-muted mb-3" style={{ opacity: 0.3 }}></i>
                                                <h5 className="text-dark mb-2">No Data Found</h5>
                                                <p className="text-muted mb-0">
                                                    {hasActiveFilters 
                                                        ? 'Try adjusting your filters to see more results' 
                                                        : 'No report data available'}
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
                .reports-dashboard {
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

                /* Gradient Header */
                .bg-gradient-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                }

                /* Custom Form Controls */
                .custom-select, .custom-input {
                    border: 2px solid #e9ecef;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                }

                .custom-select:focus, .custom-input:focus {
                    border-color: #667eea;
                    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
                }

                /* Export Buttons */
                .export-btn {
                    transition: all 0.2s ease;
                    font-weight: 600;
                }

                .export-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                }

                .btn-success {
                    background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
                    border: none;
                }

                .btn-success:hover {
                    background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
                }

                .btn-danger {
                    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
                    border: none;
                }

                .btn-danger:hover {
                    background: linear-gradient(135deg, #d62c1a 0%, #a93226 100%);
                }

                /* Active Filters */
                .active-filters {
                    background: #f8f9fa;
                    border-radius: 8px;
                    padding: 1rem;
                    border-left: 4px solid #667eea;
                }

                /* License Icon */
                .license-icon {
                    width: 36px;
                    height: 36px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 0.9rem;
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
                    font-size: 0.7rem;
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

                    .export-btn {
                        font-size: 0.875rem;
                        padding: 0.5rem 0.75rem;
                    }

                    .license-icon {
                        width: 32px;
                        height: 32px;
                        font-size: 0.8rem;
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
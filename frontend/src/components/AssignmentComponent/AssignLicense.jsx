// import React, { useState, useEffect } from 'react';
// import DeviceService from '../../service/DeviceService';
// import LicenseService from '../../service/LicenseService';
// import AssignmentService from '../../service/AssignmentService';

// export default function AssignLicense() {
//     const [devices, setDevices] = useState([]);
//     const [licenses, setLicenses] = useState([]);
//     const [selectedDevice, setSelectedDevice] = useState('');
//     const [selectedLicense, setSelectedLicense] = useState('');
//     const [assignedLicenses, setAssignedLicenses] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const [success, setSuccess] = useState(null);

//     useEffect(() => {
//         // Fetch all devices and licenses for the dropdowns
//         DeviceService.getAllDevicesSimple().then(res => setDevices(res.data));
//         LicenseService.getAllLicensesSimple().then(res => setLicenses(res.data));
//     }, []);

//     useEffect(() => {
//         // When a device is selected, fetch its assigned licenses
//         if (selectedDevice) {
//             // This requires a new endpoint on the backend
//             // For now, we'll filter the assignments client-side, but a dedicated endpoint is better
//         }
//     }, [selectedDevice]);

//     const handleAssign = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError(null);
//         setSuccess(null);

//         try {
//             const assignmentData = {
//                 deviceId: selectedDevice,
//                 licenseKey: selectedLicense,
//                 assignedOn: new Date().toISOString().split('T')[0] // YYYY-MM-DD
//             };
//             await AssignmentService.createAssignment(assignmentData);
//             setSuccess('License assigned successfully!');
//         } catch (err) {
//             setError(err.response?.data?.message || err.response?.data || 'Failed to assign license.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="container mt-4">
//             <div className="card shadow-sm w-100" style={{ maxWidth: 700, margin: 'auto' }}>
//                 <div className="card-header">
//                     <h4 className="mb-0">Assign License to Device</h4>
//                 </div>
//                 <div className="card-body">
//                     {error && <div className="alert alert-danger">{error}</div>}
//                     {success && <div className="alert alert-success">{success}</div>}
//                     <form onSubmit={handleAssign}>
//                         <div className="row">
//                             <div className="col-md-12 mb-3">
//                                 <label htmlFor="device" className="form-label">Select Device</label>
//                                 <select id="device" className="form-select" value={selectedDevice} onChange={e => setSelectedDevice(e.target.value)} required>
//                                     <option value="">-- Select a Device --</option>
//                                     {devices.map(d => <option key={d.deviceId} value={d.deviceId}>{`${d.deviceId} (${d.location})`}</option>)}
//                                 </select>
//                             </div>
//                             <div className="col-md-12 mb-3">
//                                 <label htmlFor="license" className="form-label">Select License</label>
//                                 <select id="license" className="form-select" value={selectedLicense} onChange={e => setSelectedLicense(e.target.value)} required>
//                                     <option value="">-- Select a License --</option>
//                                     {licenses.map(l => <option key={l.licenseKey} value={l.licenseKey}>{`${l.softwareName} (${l.licenseKey})`}</option>)}
//                                 </select>
//                             </div>
//                         </div>
//                         <div className="d-grid">
//                             <button type="submit" className="btn btn-primary" disabled={loading || !selectedDevice || !selectedLicense}>
//                                 {loading ? 'Assigning...' : 'Assign License'}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// }


import React, { useState, useEffect } from 'react';
import DeviceService from '../../service/DeviceService';
import LicenseService from '../../service/LicenseService';
import AssignmentService from '../../service/AssignmentService';

export default function AssignLicense() {
    const [devices, setDevices] = useState([]);
    const [licenses, setLicenses] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState('');
    const [selectedLicense, setSelectedLicense] = useState('');
    const [assignedLicenses, setAssignedLicenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    useEffect(() => {
        setLoadingData(true);
        Promise.all([
            DeviceService.getAllDevicesSimple(),
            LicenseService.getAllLicensesSimple()
        ]).then(([devicesRes, licensesRes]) => {
            setDevices(devicesRes.data);
            setLicenses(licensesRes.data);
        }).catch(err => {
            setError('Failed to load devices and licenses.');
            console.error(err);
        }).finally(() => {
            setLoadingData(false);
        });
    }, []);

    useEffect(() => {
        if (selectedDevice) {
            // Placeholder for fetching assigned licenses
        }
    }, [selectedDevice]);

    const handleAssign = async (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const assignmentData = {
                deviceId: selectedDevice,
                licenseKey: selectedLicense,
                assignedOn: new Date().toISOString().split('T')[0]
            };
            await AssignmentService.createAssignment(assignmentData);
            setSuccess('License assigned successfully!');
            // Reset form
            setSelectedDevice('');
            setSelectedLicense('');
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data || 'Failed to assign license.');
        } finally {
            setLoading(false);
        }
    };

    const getSelectedDeviceInfo = () => {
        if (!selectedDevice) return null;
        return devices.find(d => d.deviceId === selectedDevice);
    };

    const getSelectedLicenseInfo = () => {
        if (!selectedLicense) return null;
        return licenses.find(l => l.licenseKey === selectedLicense);
    };

    return (
        <div className="assign-license-container container-fluid mt-4 px-4">
            {/* Page Header */}
            <div className="page-header mb-4">
                <div className="text-center">
                    <div className="header-icon mb-3">
                        <i className="fas fa-link"></i>
                    </div>
                    <h1 className="h3 mb-1 fw-bold text-dark">
                        Assign License to Device
                    </h1>
                    <p className="text-muted mb-0">
                        Link software licenses to your devices
                    </p>
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-lg-8 col-xl-6">
                    {/* Main Card */}
                    <div className="card border-0 shadow-lg assign-card">
                        <div className="card-body p-4 p-md-5">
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

                            {loadingData ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border text-primary mb-3" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="text-muted">Loading devices and licenses...</p>
                                </div>
                            ) : (
                                <div>
                                    {/* Device Selection */}
                                    <div className="mb-4">
                                        <label htmlFor="device" className="form-label fw-semibold mb-3">
                                            <i className="fas fa-server text-primary me-2"></i>
                                            Select Device
                                        </label>
                                        <select 
                                            id="device" 
                                            className="form-select form-select-lg custom-select" 
                                            value={selectedDevice} 
                                            onChange={e => setSelectedDevice(e.target.value)} 
                                            required
                                        >
                                            <option value="">-- Choose a device --</option>
                                            {devices.map(d => (
                                                <option key={d.deviceId} value={d.deviceId}>
                                                    {`${d.deviceId} (${d.location})`}
                                                </option>
                                            ))}
                                        </select>
                                        {selectedDevice && getSelectedDeviceInfo() && (
                                            <div className="selected-info mt-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="info-icon me-3">
                                                        <i className="fas fa-desktop"></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold text-dark">Selected Device</div>
                                                        <small className="text-muted">
                                                            {getSelectedDeviceInfo().deviceId} - {getSelectedDeviceInfo().location}
                                                        </small>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Connection Indicator */}
                                    {selectedDevice && selectedLicense && (
                                        <div className="connection-indicator mb-4">
                                            <div className="connection-line"></div>
                                            <div className="connection-dot"></div>
                                        </div>
                                    )}

                                    {/* License Selection */}
                                    <div className="mb-4">
                                        <label htmlFor="license" className="form-label fw-semibold mb-3">
                                            <i className="fas fa-key text-success me-2"></i>
                                            Select License
                                        </label>
                                        <select 
                                            id="license" 
                                            className="form-select form-select-lg custom-select" 
                                            value={selectedLicense} 
                                            onChange={e => setSelectedLicense(e.target.value)} 
                                            required
                                        >
                                            <option value="">-- Choose a license --</option>
                                            {licenses.map(l => (
                                                <option key={l.licenseKey} value={l.licenseKey}>
                                                    {`${l.softwareName} (${l.licenseKey})`}
                                                </option>
                                            ))}
                                        </select>
                                        {selectedLicense && getSelectedLicenseInfo() && (
                                            <div className="selected-info mt-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="info-icon me-3">
                                                        <i className="fas fa-certificate"></i>
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold text-dark">Selected License</div>
                                                        <small className="text-muted">
                                                            {getSelectedLicenseInfo().softwareName} - {getSelectedLicenseInfo().licenseKey}
                                                        </small>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Assignment Summary */}
                                    {selectedDevice && selectedLicense && (
                                        <div className="assignment-summary mb-4">
                                            <div className="summary-header">
                                                <i className="fas fa-clipboard-check me-2"></i>
                                                Assignment Summary
                                            </div>
                                            <div className="summary-body">
                                                <div className="summary-row">
                                                    <span className="summary-label">Device:</span>
                                                    <span className="summary-value">{getSelectedDeviceInfo()?.deviceId}</span>
                                                </div>
                                                <div className="summary-row">
                                                    <span className="summary-label">License:</span>
                                                    <span className="summary-value">{getSelectedLicenseInfo()?.softwareName}</span>
                                                </div>
                                                <div className="summary-row">
                                                    <span className="summary-label">Date:</span>
                                                    <span className="summary-value">{new Date().toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <div className="d-grid">
                                        <button 
                                            type="button"
                                            onClick={handleAssign}
                                            className="btn btn-primary btn-lg shadow-sm" 
                                            disabled={loading || !selectedDevice || !selectedLicense}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                    Assigning...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fas fa-link me-2"></i>
                                                    Assign License
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Help Text */}
                                    <div className="help-text mt-4">
                                        <i className="fas fa-info-circle me-2"></i>
                                        <small className="text-muted">
                                            Select both a device and a license to create an assignment. The license will be linked to the selected device.
                                        </small>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .assign-license-container {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    padding-top: 2rem;
                    padding-bottom: 2rem;
                }

                .page-header {
                    color: white;
                    margin-bottom: 2rem;
                }

                .header-icon {
                    width: 80px;
                    height: 80px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto;
                    font-size: 2rem;
                    backdrop-filter: blur(10px);
                }

                .page-header h1 {
                    color: white;
                }

                .page-header p {
                    color: rgba(255, 255, 255, 0.9);
                }

                /* Main Card */
                .assign-card {
                    border-radius: 16px;
                    overflow: hidden;
                    animation: slideUp 0.5s ease;
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Custom Select */
                .custom-select {
                    border: 2px solid #e9ecef;
                    border-radius: 12px;
                    padding: 0.75rem 1rem;
                    transition: all 0.3s ease;
                    background-color: #f8f9fa;
                }

                .custom-select:focus {
                    border-color: #667eea;
                    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
                    background-color: white;
                }

                .custom-select option {
                    padding: 0.75rem;
                }

                /* Selected Info */
                .selected-info {
                    background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
                    border-radius: 12px;
                    padding: 1rem;
                    animation: fadeIn 0.3s ease;
                }

                .info-icon {
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.25rem;
                }

                /* Connection Indicator */
                .connection-indicator {
                    position: relative;
                    text-align: center;
                    margin: 2rem 0;
                }

                .connection-line {
                    height: 2px;
                    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
                    margin: 0 auto;
                    width: 60%;
                }

                .connection-dot {
                    width: 12px;
                    height: 12px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    border-radius: 50%;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% {
                        box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
                    }
                    50% {
                        box-shadow: 0 0 0 10px rgba(102, 126, 234, 0);
                    }
                }

                /* Assignment Summary */
                .assignment-summary {
                    background: #f8f9fa;
                    border-radius: 12px;
                    overflow: hidden;
                    animation: fadeIn 0.3s ease;
                }

                .summary-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 1rem 1.25rem;
                    font-weight: 600;
                }

                .summary-body {
                    padding: 1.25rem;
                }

                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    padding: 0.5rem 0;
                    border-bottom: 1px solid #e9ecef;
                }

                .summary-row:last-child {
                    border-bottom: none;
                }

                .summary-label {
                    color: #6c757d;
                    font-weight: 500;
                }

                .summary-value {
                    color: #2c3e50;
                    font-weight: 600;
                }

                /* Help Text */
                .help-text {
                    background: #f8f9fa;
                    border-radius: 8px;
                    padding: 1rem;
                    border-left: 4px solid #667eea;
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

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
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
                    padding: 1rem 2rem;
                    font-size: 1.1rem;
                }

                .btn-primary:hover:not(:disabled) {
                    background: linear-gradient(135deg, #5568d3 0%, #65408b 100%);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
                }

                .btn-primary:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }

                /* Spinner */
                .spinner-border {
                    width: 1.5rem;
                    height: 1.5rem;
                }

                /* Shadow */
                .shadow-lg {
                    box-shadow: 0 1rem 3rem rgba(0,0,0,0.175) !important;
                }

                /* Responsive */
                @media (max-width: 768px) {
                    .assign-license-container {
                        padding: 1rem;
                    }

                    .card-body {
                        padding: 1.5rem !important;
                    }

                    .header-icon {
                        width: 64px;
                        height: 64px;
                        font-size: 1.5rem;
                    }

                    .info-icon {
                        width: 40px;
                        height: 40px;
                        font-size: 1rem;
                    }

                    .btn-primary {
                        font-size: 1rem;
                        padding: 0.75rem 1.5rem;
                    }
                }
            `}</style>
        </div>
    );
}
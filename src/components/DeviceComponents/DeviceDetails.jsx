// import React, { useState, useEffect, useCallback } from 'react';
// import { useParams } from 'react-router-dom';
// import DeviceService from '../../service/DeviceService';
// import SoftwareService from '../../service/SoftwareService';
// import SoftwareForm from '../SoftwareComponent/SoftwareForm';

// export default function DeviceDetails() {
//     const [device, setDevice] = useState(null);
//     const [software, setSoftware] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for custom dropdown
//     const { id } = useParams();

//     const fetchDeviceDetails = useCallback(async () => {
//         setLoading(true);
//         try {
//             const deviceRes = await DeviceService.getDevice(id);
//             setDevice(deviceRes.data);

//             const softwareRes = await DeviceService.getSoftwareForDevice(id);
//             setSoftware(softwareRes.data);
//         } catch (err) {
//             setError('Failed to load device details.');
//         }
//         setLoading(false);
//     }, [id]);

//     useEffect(() => {
//         fetchDeviceDetails();
//     }, [fetchDeviceDetails]);

//     const handleSoftwareSave = () => {
//         setShowAddForm(false);
//         fetchDeviceDetails();
//     };

//     const handleStatusChange = async (newStatus) => {
//         if (!device) return;
//         try {
//             const updatedDeviceData = { ...device, status: newStatus };
//             const response = await DeviceService.updateDevice(id, updatedDeviceData);
//             setDevice(response.data);
//             setIsDropdownOpen(false); // Close dropdown after selection
//         } catch (err) {
//             setError(err.response?.data?.message || 'Failed to update device status.');
//         }
//     };

//     if (loading) return <div className="container mt-4">Loading...</div>;
//     if (error) return <div className="container mt-4 alert alert-danger">{error}</div>;
//     if (!device) return <div className="container mt-4">Device not found.</div>;

//     const primarySoftware = software.length > 0 ? software[0] : null;

//     return (
//         <div className="container mt-4">
//             <div className="card shadow-sm" style={{ maxWidth: 700, margin: 'auto' }}>
//                 <div className="card-header">
//                     <h4 className="mb-0">Device: {device.deviceId}</h4>
//                 </div>
//                 <div className="card-body">
//                     {error && <div className="alert alert-danger">{error}</div>}
                    
//                     {primarySoftware ? (
//                         <>
//                             <p className="mb-1"><strong>Installed Software:</strong> {primarySoftware.softwareName} {primarySoftware.currentVersion}</p>
//                             <p className="mb-1"><strong>Latest Vendor Version:</strong> {primarySoftware.latestVersion || 'N/A'}</p>
//                             <p><strong>Status:</strong> <span className={`badge bg-${primarySoftware.status === 'UP_TO_DATE' ? 'success' : 'warning'}`}>{primarySoftware.status}</span></p>
//                         </>
//                     ) : (
//                         <p>No software information available for this device.</p>
//                     )}

//                     <hr />

//                     <p className="mb-2"><strong>Lifecycle Stage:</strong> {device.status}</p>

//                     <div className="d-flex gap-2 mt-3">
//                         <div className="dropdown">
//                             {/* This button now toggles the React state */}
//                             <button className="btn btn-secondary dropdown-toggle" type="button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
//                                 Update Status
//                             </button>
//                             {/* This menu is now rendered conditionally based on the React state */}
//                             {isDropdownOpen && (
//                                 <ul className="dropdown-menu show" style={{ position: 'absolute' }}>
//                                     <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('ACTIVE')}>ACTIVE</a></li>
//                                     <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('MAINTENANCE')}>MAINTENANCE</a></li>
//                                     <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('OBSOLETE')}>OBSOLETE</a></li>
//                                     <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('DECOMMISSIONED')}>DECOMMISSIONED</a></li>
//                                 </ul>
//                             )}
//                         </div>
//                     </div>

//                     <hr />

//                     {showAddForm ? (
//                         <SoftwareForm deviceId={id} onSave={handleSoftwareSave} />
//                     ) : (
//                         <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>+ Add Software</button>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }



import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import DeviceService from '../../service/DeviceService';
import AssignmentService from '../../service/AssignmentService';
import SoftwareForm from '../SoftwareComponent/SoftwareForm';

export default function DeviceDetails() {
    const [device, setDevice] = useState(null);
    const [software, setSoftware] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [revokingId, setRevokingId] = useState(null);
    const { id } = useParams();

    const fetchDeviceDetails = useCallback(async () => {
        // Don't set loading to true here to allow for smoother background refreshes
        try {
            // Use Promise.all to fetch all data in parallel for better performance
            const [deviceRes, softwareRes, assignmentsRes] = await Promise.all([
                DeviceService.getDevice(id),
                DeviceService.getSoftwareForDevice(id),
                AssignmentService.getAssignmentsForDevice(id)
            ]);

            setDevice(deviceRes.data);
            setSoftware(softwareRes.data);
            setAssignments(assignmentsRes.data);
        } catch (err) {
            setError('Failed to load device details.');
            console.error("Fetch error:", err);
        }
    }, [id]);

    useEffect(() => {
        setLoading(true); // Set loading only on the initial fetch
        fetchDeviceDetails().finally(() => setLoading(false));
    }, [fetchDeviceDetails]);

    const handleSoftwareSave = () => {
        setShowAddForm(false);
        fetchDeviceDetails(); // Refresh all data after saving software
    };

    const handleStatusChange = async (newStatus) => {
        if (!device) return;
        try {
            const updatedDeviceData = { ...device, status: newStatus };
            const response = await DeviceService.updateDevice(id, updatedDeviceData);
            setDevice(response.data); // Update local state with the new device data
            setIsDropdownOpen(false); // Close dropdown after selection
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update device status.');
        }
    };

    const handleRevokeLicense = async (assignmentId) => {
        setRevokingId(assignmentId); // Disable button to prevent multiple clicks
        try {
            await AssignmentService.deleteAssignment(assignmentId);
            // Refresh the data to show the license has been removed
            fetchDeviceDetails();
        } catch (err) {
            alert(`Failed to revoke license: ${err.response?.data?.message || err.message}`);
            console.error("Revoke error:", err);
        } finally {
            setRevokingId(null); // Re-enable button
        }
    };

    if (loading) return <div className="container mt-4 text-center"><h3>Loading...</h3></div>;
    if (error) return <div className="container mt-4 alert alert-danger">{error}</div>;
    if (!device) return <div className="container mt-4">Device not found.</div>;

    const primarySoftware = software.length > 0 ? software[0] : null;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm" style={{ maxWidth: 700, margin: 'auto' }}>
                <div className="card-header">
                    <h4 className="mb-0">Device: {device.deviceId}</h4>
                </div>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}

                    {/* --- Software Info Section --- */}
                    {primarySoftware ? (
                        <>
                            <p className="mb-1"><strong>Installed Software:</strong> {primarySoftware.softwareName} {primarySoftware.currentVersion}</p>
                            <p className="mb-1"><strong>Latest Vendor Version:</strong> {primarySoftware.latestVersion || 'N/A'}</p>
                            <p><strong>Status:</strong> <span className={`badge bg-${primarySoftware.status === 'UP_TO_DATE' ? 'success' : 'warning'}`}>{primarySoftware.status}</span></p>
                        </>
                    ) : (
                        <p>No software information available for this device.</p>
                    )}

                    <hr />

                    {/* --- Assigned Licenses Section (New) --- */}
                    <h5 className="mb-3">Assigned Licenses</h5>
                    {assignments.length > 0 ? (
                        <ul className="list-group list-group-flush mb-3">
                            {assignments.map(assignment => (
                                <li key={assignment.assignmentId} className="list-group-item d-flex justify-content-between align-items-center ps-0">
                                    <div>
                                        <strong>License Key:</strong>
                                        <Link to={`/licenses/edit/${assignment.licenseKey}`} className="ms-2">{assignment.licenseKey}</Link>
                                        <br />
                                        <small className="text-muted">Assigned On: {new Date(assignment.assignedOn).toLocaleDateString()}</small>
                                    </div>
                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => handleRevokeLicense(assignment.assignmentId)}
                                        disabled={revokingId === assignment.assignmentId}
                                    >
                                        {revokingId === assignment.assignmentId ? 'Revoking...' : 'Revoke'}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : <p>No licenses are currently assigned.</p>}

                    <hr />

                    {/* --- Lifecycle and Actions Section --- */}
                    <p className="mb-2"><strong>Lifecycle Stage:</strong> {device.status}</p>

                    <div className="d-flex gap-2 mt-3">
                        <div className="dropdown">
                            <button className="btn btn-secondary dropdown-toggle" type="button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                                Update Status
                            </button>
                            {isDropdownOpen && (
                                <ul className="dropdown-menu show" style={{ position: 'absolute' }}>
                                    <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('ACTIVE')}>ACTIVE</a></li>
                                    <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('MAINTENANCE')}>MAINTENANCE</a></li>
                                    <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('OBSOLETE')}>OBSOLETE</a></li>
                                    <li><a className="dropdown-item" href="#" onClick={() => handleStatusChange('DECOMMISSIONED')}>DECOMMISSIONED</a></li>
                                </ul>
                            )}
                        </div>
                    </div>

                    <hr />

                    {/* --- Add Software Form Section --- */}
                    {showAddForm ? (
                        <SoftwareForm deviceId={id} onSave={handleSoftwareSave} />
                    ) : (
                        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>+ Add Software</button>
                    )}
                </div>
            </div>
        </div>
    );
}
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import LicenseService from '../../service/LicenseService';

export default function LicenseDetails() {
    const [license, setLicense] = useState(null);
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { licenseKey } = useParams();

    const fetchLicenseDetails = useCallback(async () => {
        try {
            const [licenseRes, assignmentsRes] = await Promise.all([
                LicenseService.getLicense(licenseKey),
                LicenseService.getAssignmentsForLicense(licenseKey)
            ]);

            setLicense(licenseRes.data);
            setAssignments(assignmentsRes.data);
        } catch (err) {
            setError('Failed to load license details. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [licenseKey]);

    useEffect(() => {
        setLoading(true);
        fetchLicenseDetails();
    }, [fetchLicenseDetails]);

    if (loading) {
        return <div className="container mt-4 text-center"><h3>Loading license details...</h3></div>;
    }

    if (error) {
        return <div className="container mt-4 alert alert-danger">{error}</div>;
    }

    if (!license) {
        return <div className="container mt-4">License not found.</div>;
    }

    return (
        <main className="container my-5">
            <div className="card shadow-sm mb-4">
                <div className="card-header d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">License Details: {license.licenseKey}</h4>
                    <Link to={`/licenses/edit/${license.licenseKey}`} className="btn btn-sm btn-outline-primary">Edit License</Link>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <p><strong>Software:</strong> {license.softwareName}</p>
                            <p><strong>Vendor:</strong> {license.vendorName || 'N/A'}</p>
                            <p><strong>Type:</strong> {license.licenseType}</p>
                        </div>
                        <div className="col-md-6">
                            <p><strong>Valid From:</strong> {new Date(license.validFrom).toLocaleDateString()}</p>
                            <p><strong>Expires On:</strong> {new Date(license.validTo).toLocaleDateString()}</p>
                            <p><strong>Usage:</strong> {license.usageCount} / {license.maxUsage || '∞'}</p>
                            
                        </div>
                    </div>
                    <p><strong>Cost: ₹</strong>{license.cost}</p>
                    {license.notes && <p><strong>Notes:</strong> {license.notes}</p>}
                </div>
            </div>

            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">Assigned to Devices</h5>
                </div>
                <div className="card-body">
                    {assignments.length > 0 ? (
                        <ul className="list-group list-group-flush">
                            {assignments.map(assignment => (
                                <li key={assignment.assignmentId} className="list-group-item d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>Device ID:</strong>
                                        <Link to={`/devicesdetail/${assignment.deviceId}`} className="ms-2">{assignment.deviceId}</Link>
                                    </div>
                                    <small className="text-muted">Assigned On: {new Date(assignment.assignedOn).toLocaleDateString()}</small>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>This license is not currently assigned to any devices.</p>
                    )}
                </div>
            </div>
        </main>
    );
}
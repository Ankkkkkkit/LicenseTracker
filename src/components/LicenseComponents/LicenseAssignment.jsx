import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import LicenseService from '../../service/LicenseService';

export default function LicenseAssignment() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { licenseKey } = useParams();

    const fetchAssignments = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // This service method needs to be created
            const response = await LicenseService.getAssignmentsForLicense(licenseKey);
            setAssignments(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load license assignments.');
        } finally {
            setLoading(false);
        }
    }, [licenseKey]);

    useEffect(() => {
        fetchAssignments();
    }, [fetchAssignments]);

    if (loading) return <div className="container mt-4">Loading assignments...</div>;
    if (error) return <div className="container mt-4 alert alert-danger">{error}</div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm">
                <div className="card-header">
                    <h4 className="mb-0">Devices Assigned to License: {licenseKey}</h4>
                </div>
                <div className="card-body">
                    {assignments.length > 0 ? (
                        <ul className="list-group">
                            {assignments.map(assignment => (
                                <li key={assignment.assignmentId} className="list-group-item d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>Device ID:</strong> {assignment.deviceId}
                                        <br />
                                        <small className="text-muted">Assigned On: {assignment.assignedOn}</small>
                                    </div>
                                    <Link to={`/devicesdetail/${assignment.deviceId}`} className="btn btn-sm btn-outline-primary">
                                        View Device
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No devices are currently assigned to this license.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
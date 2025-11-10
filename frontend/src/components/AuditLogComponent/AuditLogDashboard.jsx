import React, { useState, useEffect, useCallback } from 'react';
import AuditLogService from '../../service/AuditLogService';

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

    return (
        <main className="container my-5">
            <h1 className="h3 mb-4">Audit Logs</h1>
            <div className="row mb-3">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by License Key or Device ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="card shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>Action</th>
                                    <th>Entity ID</th>
                                    <th>Performed By</th>
                                    <th>Date</th>
                                    <th>Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-4">Loading...</td></tr>
                                ) : error ? (
                                    <tr><td colSpan="5" className="text-center py-4 text-danger">{error}</td></tr>
                                ) : logs.length > 0 ? (
                                    logs.map(log => (
                                        <tr key={log.logId}>
                                            <td>{log.action}</td>
                                            <td>{log.entityId}</td>
                                            <td>{log.userEmail}</td>
                                            <td>{new Date(log.timestamp).toLocaleString()}</td>
                                            <td>{parseDetails(log.details)}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan="5" className="text-center py-4">No audit logs found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
}




import React, { useState } from 'react';
import SoftwareService from '../../service/SoftwareService';

export default function SoftwareForm({ deviceId, existingSoftware, onSave }) {
    const [formData, setFormData] = useState({
        deviceId: deviceId,
        softwareName: existingSoftware?.softwareName || '',
        currentVersion: existingSoftware?.currentVersion || '',
        latestVersion: existingSoftware?.latestVersion || '',
        status: existingSoftware?.status || 'UP_TO_DATE',
        lastChecked: existingSoftware?.lastChecked || new Date().toISOString().split('T')[0]
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const action = existingSoftware?.svId
            ? SoftwareService.updateSoftware(existingSoftware.svId, formData)
            : SoftwareService.createSoftware(formData);

        try {
            await action;
            onSave(); // Notify parent component to refresh
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save software.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card mt-4">
            <div className="card-body">
                <h5 className="card-title">{existingSoftware ? 'Edit' : 'Add'} Software</h5>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label htmlFor="softwareName" className="form-label">Software Name</label>
                            <input type="text" id="softwareName" name="softwareName" className="form-control" value={formData.softwareName} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label htmlFor="currentVersion" className="form-label">Current Version</label>
                            <input type="text" id="currentVersion" name="currentVersion" className="form-control" value={formData.currentVersion} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label htmlFor="latestVersion" className="form-label">Latest Version</label>
                            <input type="text" id="latestVersion" name="latestVersion" className="form-control" value={formData.latestVersion} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label htmlFor="status" className="form-label">Status</label>
                            <select id="status" name="status" className="form-select" value={formData.status} onChange={handleChange}>
                                <option value="UP_TO_DATE">Up to Date</option>
                                <option value="OUTDATED">Outdated</option>
                                <option value="CRITICAL">Critical</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Software'}
                    </button>
                </form>
            </div>
        </div>
    );
}

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DeviceService from '../../service/DeviceService';

export default function DeviceForm() {
    const [formData, setFormData] = useState({
        deviceId: '',
        type: '',
        ipAddress: '',
        location: '',
        model: '',
        status: 'ACTIVE'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams(); // For editing

    useEffect(() => {
        if (id) {
            setLoading(true);
            DeviceService.getDevice(id)
                .then(response => {
                    setFormData(response.data);
                })
                .catch(err => setError('Failed to fetch device data.'))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const action = id
            ? DeviceService.updateDevice(id, formData)
            : DeviceService.createDevice(formData);

        try {
            await action;
            navigate('/devices');
        } catch (err) {
            setError(err.response?.data?.message || (id ? 'Failed to update device.' : 'Failed to create device.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm w-100" style={{ maxWidth: 600, margin: 'auto' }}>
                <div className="card-header">
                    <h4 className="mb-0">{id ? 'Edit Device' : 'Add Device'}</h4>
                </div>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="deviceId" className="form-label">Device ID</label>
                                <input type="text" id="deviceId" name="deviceId" className="form-control" value={formData.deviceId} onChange={handleChange} required disabled={!!id} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="type" className="form-label">Type</label>
                                <input type="text" id="type" name="type" className="form-control" value={formData.type} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="ipAddress" className="form-label">IP Address</label>
                                <input type="text" id="ipAddress" name="ipAddress" className="form-control" value={formData.ipAddress} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="location" className="form-label">Location</label>
                                <input type="text" id="location" name="location" className="form-control" value={formData.location} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="model" className="form-label">Model</label>
                                <input type="text" id="model" name="model" className="form-control" value={formData.model} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="status" className="form-label">Status</label>
                                <select id="status" name="status" className="form-select" value={formData.status} onChange={handleChange}>
                                    <option value="ACTIVE">ACTIVE</option>
                                    <option value="OBSOLETE">OBSOLETE</option>
                                    <option value="MAINTENANCE">MAINTENANCE</option>
                                    <option value="DECOMMISSIONED">DECOMMISSIONED</option>
                                </select>
                            </div>
                        </div>
                        <div className="d-grid">
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Saving...' : (id ? 'Update Device' : 'Add Device')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

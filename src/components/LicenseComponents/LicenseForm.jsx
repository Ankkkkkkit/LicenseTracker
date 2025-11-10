import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LicenseService from '../../service/LicenseService';
import VendorService from '../../service/VendorService';

export default function LicenseForm() {
    const [formData, setFormData] = useState({
        licenseKey: '',
        softwareName: '',
        vendorId: '',
        validFrom: '',
        validTo: '',
        licenseType: 'PER_DEVICE',
        maxUsage: 0,
        cost:'',
        notes: ''
    });
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { licenseKey } = useParams(); // For editing

    useEffect(() => {
        // Fetch vendors for the dropdown
        VendorService.getAllVendors()
            .then(response => setVendors(response.data))
            .catch(err => setError('Failed to fetch vendors.'));

        // If we are editing, fetch the license data
        if (licenseKey) {
            setLoading(true);
            LicenseService.getLicense(licenseKey)
                .then(response => {
                    const { vendorId, ...rest } = response.data;
                    setFormData({ ...rest, vendorId: vendorId || '' });
                })
                .catch(err => setError('Failed to fetch license data.'))
                .finally(() => setLoading(false));
        }
    }, [licenseKey]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const action = licenseKey
            ? LicenseService.updateLicense(licenseKey, formData)
            : LicenseService.createLicense(formData);

        try {
            await action;
            navigate('/licenses');
        } catch (err) {
            setError(err.response?.data?.message || (licenseKey ? 'Failed to update license.' : 'Failed to create license.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm w-100" style={{ maxWidth: 600, margin: 'auto' }}>
                <div className="card-header">
                    <h4 className="mb-0">{licenseKey ? 'Edit License' : 'Add License'}</h4>
                </div>
                <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="licenseKey" className="form-label">License Key</label>
                                <input type="text" id="licenseKey" name="licenseKey" className="form-control" value={formData.licenseKey} onChange={handleChange} required disabled={!!licenseKey} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="softwareName" className="form-label">Software Name</label>
                                <input type="text" id="softwareName" name="softwareName" className="form-control" value={formData.softwareName} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="vendorId" className="form-label">Vendor</label>
                                <select id="vendorId" name="vendorId" className="form-select" value={formData.vendorId} onChange={handleChange}>
                                    <option value="">Select a Vendor</option>
                                    {vendors.map(v => <option key={v.vendorId} value={v.vendorId}>{v.vendorName}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="licenseType" className="form-label">License Type</label>
                                <select id="licenseType" name="licenseType" className="form-select" value={formData.licenseType} onChange={handleChange}>
                                    <option value="PER_DEVICE">Per Device</option>
                                    <option value="PER_USER">Per User</option>
                                    <option value="ENTERPRISE">Enterprise</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="validFrom" className="form-label">Valid From</label>
                                <input type="date" id="validFrom" name="validFrom" className="form-control" value={formData.validFrom} onChange={handleChange} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="validTo" className="form-label">Valid To</label>
                                <input type="date" id="validTo" name="validTo" className="form-control" value={formData.validTo} onChange={handleChange} />
                            </div>
                            <div className="col-md-12 mb-3">
                                <label htmlFor="maxUsage" className="form-label">Max Usage (0 for unlimited)</label>
                                <input type="number" id="maxUsage" name="maxUsage" className="form-control" value={formData.maxUsage} onChange={handleChange} />
                            </div>
                            <div className="col-md-12 mb-3">
                                <label htmlFor="notes" className="form-label">Notes</label>
                                <textarea id="notes" name="notes" className="form-control" value={formData.notes} onChange={handleChange}></textarea>
                            </div>
                            <div className="col-md-12 mb-3">
                                <label htmlFor="cost" className="form-label">Cost</label>
                                <input type='number' id="cost" name="cost" className="form-control" value={formData.cost} onChange={handleChange}/>
                            </div>
                        </div>
                        <div className="d-grid">
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Saving...' : (licenseKey ? 'Update License' : 'Add License')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

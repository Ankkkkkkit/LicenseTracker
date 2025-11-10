import React, { useState, useEffect } from 'react';
import VendorService from '../../service/VendorService';

export default function VendorForm({ onSave, onCancel, vendorToEdit }) {
    const [vendorName, setVendorName] = useState('');
    const [supportEmail, setSupportEmail] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const isEditing = vendorToEdit != null;

    useEffect(() => {
        if (isEditing) {
            setVendorName(vendorToEdit.vendorName);
            setSupportEmail(vendorToEdit.supportEmail);
        } else {
            setVendorName('');
            setSupportEmail('');
        }
    }, [vendorToEdit, isEditing]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        const vendorData = { vendorName, supportEmail };

        try {
            if (isEditing) {
                await VendorService.updateVendor(vendorToEdit.vendorId, vendorData);
            } else {
                await VendorService.createVendor(vendorData);
            }
            onSave();
        } catch (err) {
            setError(err.response?.data?.message || (isEditing ? 'Failed to update vendor.' : 'Failed to create vendor.'));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">{isEditing ? 'Edit Vendor' : 'Add New Vendor'}</h5>
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="vendorName" className="form-label">Vendor Name</label>
                        <input type="text" className="form-control" id="vendorName" value={vendorName} onChange={(e) => setVendorName(e.target.value)} required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="supportEmail" className="form-label">Support Email</label>
                        <input type="email" className="form-control" id="supportEmail" value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} required />
                    </div>
                    <div className="d-flex justify-content-end">
                        <button type="button" className="btn btn-secondary me-2" onClick={onCancel} disabled={submitting}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={submitting}>
                            {submitting ? 'Saving...' : 'Save Vendor'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
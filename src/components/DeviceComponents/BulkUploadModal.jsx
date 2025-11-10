import React, { useState } from 'react';
import Papa from 'papaparse';
import DeviceService from '../../service/DeviceService';

export default function BulkUploadModal({ show, onClose, onUploadSuccess }) {
    const [file, setFile] = useState(null);
    const [previewData, setPreviewData] = useState([]);
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'text/csv') {
            setFile(selectedFile);
            setError('');
            Papa.parse(selectedFile, {
                header: true,
                skipEmptyLines: true,
                preview: 5, // Show a preview of the first 5 rows
                complete: (results) => {
                    setPreviewData(results.data);
                },
            });
        } else {
            setFile(null);
            setPreviewData([]);
            setError('Please select a valid CSV file.');
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a file to upload.');
            return;
        }
        setUploading(true);
        setError('');

        const formData = new FormData();
        formData.append('file', file);

        try {
            await DeviceService.bulkUploadDevices(formData);
            alert('Devices imported successfully!');
            onUploadSuccess(); // Callback to refresh the dashboard
            handleClose();
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred during upload.');
        } finally {
            setUploading(false);
        }
    };

    const handleClose = () => {
        setFile(null);
        setPreviewData([]);
        setError('');
        onClose();
    };

    if (!show) {
        return null;
    }

    return (
        <div className="modal show" tabIndex="-1" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Bulk Upload Devices</h5>
                        <button type="button" className="btn-close" onClick={handleClose}></button>
                    </div>
                    <div className="modal-body">
                        {error && <div className="alert alert-danger">{error}</div>}
                        <div className="mb-3">
                            <label htmlFor="formFile" className="form-label">Select CSV File</label>
                            <input className="form-control" type="file" id="formFile" accept=".csv" onChange={handleFileChange} />
                            <div className="form-text">
                                CSV headers must match: <code>deviceId,ipAddress,type,location,status,model</code>
                            </div>
                        </div>

                        {previewData.length > 0 && (
                            <div>
                                <h6>Upload Preview (First 5 Rows)</h6>
                                <div className="table-responsive">
                                    <table className="table table-sm table-bordered">
                                        <thead>
                                            <tr>
                                                {Object.keys(previewData[0]).map(key => <th key={key}>{key}</th>)}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {previewData.map((row, index) => (
                                                <tr key={index}>
                                                    {Object.values(row).map((val, i) => <td key={i}>{val}</td>)}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={handleClose}>Close</button>
                        <button type="button" className="btn btn-primary" onClick={handleUpload} disabled={!file || uploading}>
                            {uploading ? 'Uploading...' : 'Confirm and Upload'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
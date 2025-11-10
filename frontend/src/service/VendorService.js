import axios from 'axios';

const token = localStorage.getItem('token');
if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

const API_URL = 'http://localhost:9090/api/vendors';

const VendorService = {
    getAllVendors() {
        return axios.get(API_URL);
    },

    createVendor(vendorData) {
        return axios.post(API_URL, vendorData);
    },
    updateVendor(vendorId, vendorData) {
        return axios.put(`${API_URL}/${vendorId}`, vendorData);
    },

    deleteVendor(vendorId) {
        return axios.delete(`${API_URL}/${vendorId}`);
    }
};

export default VendorService;

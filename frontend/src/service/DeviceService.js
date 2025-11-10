import axios from 'axios';

const API_URL = 'http://localhost:9090/api/devices';

const DeviceService = {
    getDevices(page = 0, size = 10, search = '') {
        return axios.get(API_URL, {
            params: { page, size, search }
        });
    },

    getDevice(deviceId) {
        return axios.get(`${API_URL}/${deviceId}`);
    },

    createDevice(deviceData) {
        return axios.post(API_URL, deviceData);
    },

    updateDevice(deviceId, deviceData) {
        return axios.put(`${API_URL}/${deviceId}`, deviceData);
    },

    deleteDevice(deviceId) {
        return axios.delete(`${API_URL}/${deviceId}`);
    },

    getAllDevicesSimple() {
        return axios.get(`${API_URL}/all`);
    },

    getSoftwareForDevice(deviceId) {
        return axios.get(`${API_URL}/${deviceId}/software`);
    },

    bulkUploadDevices(formData) {
         return axios.post(`${API_URL}/bulk-upload`, formData, {
             headers: {
                 'Content-Type': 'multipart/form-data'
             }
         });
     }
};

export default DeviceService;

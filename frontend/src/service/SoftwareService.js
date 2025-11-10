import axios from 'axios';

// --- JWT AUTHENTICATION ---
const token = localStorage.getItem('token');
if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}
// ---------------------------

const API_URL = 'http://localhost:9090/api/software';

const SoftwareService = {
    /**
     * Creates a new software version record for a device.
     * @param {object} softwareData - The software data.
     * @returns {Promise<object>} A promise that resolves to the created data.
     */
    createSoftware(softwareData) {
        return axios.post(API_URL, softwareData);
    },

    /**
     * Updates an existing software version record.
     * @param {number} svId - The ID of the software version record.
     * @param {object} softwareData - The new data.
     * @returns {Promise<object>} A promise that resolves to the updated data.
     */
    updateSoftware(svId, softwareData) {
        return axios.put(`${API_URL}/${svId}`, softwareData);
    },

    /**
     * Deletes a software version record.
     * @param {number} svId - The ID of the software version record.
     * @returns {Promise<object>} A promise that resolves on successful deletion.
     */
    deleteSoftware(svId) {
        return axios.delete(`${API_URL}/${svId}`);
    }
};

export default SoftwareService;

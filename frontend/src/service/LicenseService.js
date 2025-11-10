// import axios from 'axios';

// const API_URL = 'http://localhost:9090/api/licenses';

// const LicenseService = {
    // getLicenses(page = 0, size = 10, filter = '') {
    //     return axios.get(API_URL, {
    //         params: { page, size, filter }
    //     });
    // },

    // getLicense(licenseKey) {
    //     return axios.get(`${API_URL}/${licenseKey}`);
    // },

//     createLicense(licenseData) {
//         return axios.post(API_URL, licenseData);
//     },

//     updateLicense(licenseKey, licenseData) {
//         return axios.put(`${API_URL}/${licenseKey}`, licenseData);
//     },

    // getAssignedDevices(licenseKey) {
    //     return axios.get(`${API_URL}/${licenseKey}/devices`);
    // },

    // getAllLicensesSimple() {
    //     return axios.get(`${API_URL}/all`);
    // },

    // /**
    //  * Renews a license by one year.
    //  * @param {string} licenseKey - The key of the license to renew.
    //  * @returns {Promise<object>} A promise that resolves to the updated license data.
    //  */
    // renewLicense(licenseKey) {
    //     return axios.post(`${API_URL}/${licenseKey}/renew`);
    // },

//     getAssignmentsForLicense(licenseKey) {
//         return axios.get(`${API_URL}/${licenseKey}/assignments`);
//     },

//     /*Alerts api call
//      */
//     getExpiringLicenses(days) {
//         return axios.get(`${API_URL}/expiring`,{params:{days}});
//     }

// };

// export default LicenseService;


import axios from 'axios';

const API_URL = 'http://localhost:9090/api';

const LicenseService = {

    /**
     * Fetches a paginated list of licenses.
     * @param {number} page - The page number to fetch.
     * @param {number} size - The number of items per page.
     * @param {string} filter - The filter criteria (e.g., 'all', 'expiring_soon').
     * @param {string} search - The search term.
     * @returns {Promise} A promise that resolves to the paginated license data.
     */
    getLicenses(page, size, filter = 'all', search = '') {
        return axios.get(`${API_URL}/licenses`, {
            params: {
                page,
                size,
                filter,
                search
            }
        });
    },

    /**
     * Fetches a single license by its key.
     * @param {string} licenseKey - The key of the license to fetch.
     * @returns {Promise} A promise that resolves to the license data.
     */
    getLicenseById(licenseKey) {
        return axios.get(`${API_URL}/licenses/${licenseKey}`);
    },

    /**
     * Creates a new license.
     * @param {object} licenseData - The data for the new license.
     * @returns {Promise} A promise that resolves to the created license data.
     */
    createLicense(licenseData) {
        return axios.post(`${API_URL}/licenses`, licenseData);
    },

    /**
     * Updates an existing license.
     * @param {string} licenseKey - The key of the license to update.
     * @param {object} licenseData - The updated license data.
     * @returns {Promise} A promise that resolves to the updated license data.
     */
    updateLicense(licenseKey, licenseData) {
        return axios.put(`${API_URL}/licenses/${licenseKey}`, licenseData);
    },

    /**
     * Deletes a license by its key.
     * @param {string} licenseKey - The key of the license to delete.
     * @returns {Promise} A promise that resolves on successful deletion.
     */
    deleteLicense(licenseKey) {
        return axios.delete(`${API_URL}/licenses/${licenseKey}`);
    },

    /**
     * Fetches all assignments for a specific license.
     * @param {string} licenseKey - The key of the license.
     * @returns {Promise} A promise that resolves to a list of assignments.
     */
    getAssignmentsForLicense(licenseKey) {
        return axios.get(`${API_URL}/licenses/${licenseKey}/assignments`);
    },

    /**
     * Fetches licenses that are expiring within a given number of days.
     * @param {number} days - The number of days to look ahead for expirations.
     * @returns {Promise} A promise that resolves to a list of expiring licenses.
     */
    getExpiringLicenses(days) {
        return axios.get(`${API_URL}/licenses/expiring`, { params: { days } });
    },

    /**
     * Sends a request to the backend to email reminders for a list of licenses.
     * @param {string[]} licenseKeys - An array of license keys to send reminders for.
     * @returns {Promise} A promise that resolves on successful request.
     */
    sendExpirationReminders(licenseKeys) {
        return axios.post(`${API_URL}/notifications/send-reminders`, licenseKeys);
    },

        /**
     * Renews a license by one year.
     * @param {string} licenseKey - The key of the license to renew.
     * @returns {Promise<object>} A promise that resolves to the updated license data.
     */
    renewLicense(licenseKey) {
        return axios.post(`${API_URL}/licenses/${licenseKey}/renew`);
    },

    // getLicenses(page = 0, size = 10, filter = '') {
    //     return axios.get(API_URL, {
    //         params: { page, size, filter }
    //     });
    // },

    getLicense(licenseKey) {
        return axios.get(`${API_URL}/licenses/${licenseKey}`);
    },

    getAssignedDevices(licenseKey) {
        return axios.get(`${API_URL}/licenses/${licenseKey}/devices`);
    },

    getAllLicensesSimple() {
        return axios.get(`${API_URL}/licenses/all`);
    }
};

export default LicenseService;
// import axios from 'axios';

// const API_URL = 'http://localhost:9090/api';

// const ReportService = {
//     generateReport(params) {
//         return axios.get(`${API_URL}/reports`, { params });
//     }
// };

// export default ReportService;


// import axios from 'axios';

// const API_URL = 'http://localhost:9090/api';

// const ReportService = {
//     /**
//      * Generates a report by making an API call to the backend.
//      * It cleans up the parameters to ensure only non-empty values are sent,
//      * preventing backend errors for optional numeric fields.
//      *
//      * @param {object} rawParams - An object containing filter parameters (vendorId, softwareName, location).
//      * @returns {Promise} A promise that resolves to the report data.
//      */
//     generateReport(rawParams) {
//         // Clean up parameters: remove any keys with empty or null values.
//         // This prevents sending `vendorId=` which causes a type mismatch on the backend.
//         const cleanedParams = {};
//         for (const key in rawParams) {
//             // Check if the value is not null, undefined, or an empty string
//             if (rawParams[key] !== null && rawParams[key] !== undefined && rawParams[key] !== '') {
//                 cleanedParams[key] = rawParams[key];
//             }
//         }
//         return axios.get(`${API_URL}/reports`, { params: cleanedParams });
//     }
// };

// export default ReportService;


import axios from 'axios';

const API_URL = 'http://localhost:9090/api';

const ReportService = {
    /**
     * Generates a report by making an API call to the backend.
     * It cleans up the parameters to ensure only valid values are sent,
     * preventing backend errors for optional numeric fields.
     *
     * @param {object} rawParams - An object containing filter parameters (vendorId, softwareName, location).
     * @returns {Promise} A promise that resolves to the report data.
     */
    generateReport(rawParams) {
        // Clean up parameters: remove any keys with null, undefined, or empty string values.
        // This prevents sending `vendorId=` which causes a type mismatch on the backend,
        // while correctly allowing a valid value like 0.
        const cleanedParams = {};
        for (const key in rawParams) {
            if (rawParams[key] !== null && rawParams[key] !== undefined && rawParams[key] !== '') {
                cleanedParams[key] = rawParams[key];
            }
        }
        return axios.get(`${API_URL}/reports`, { params: cleanedParams });
    }
};

export default ReportService;
import axios from 'axios';

const API_URL = 'http://localhost:9090/api/assignments';

const AssignmentService = {
    createAssignment(assignmentData) {
        return axios.post(API_URL, assignmentData);
    },

    getAssignmentsForDevice(deviceId) {
        return axios.get(`${API_URL}/device/${deviceId}`);
    },

    deleteAssignment(assignmentId) {
        return axios.delete(`${API_URL}/${assignmentId}`);
    }
};

export default AssignmentService;

import axios from 'axios';

const API_URL = 'http://localhost:9090/api';

const AuditLogService = {
    getLogs(searchTerm) {
        return axios.get(`${API_URL}/audit-logs`, { params: { searchTerm } });
    }
};

export default AuditLogService;
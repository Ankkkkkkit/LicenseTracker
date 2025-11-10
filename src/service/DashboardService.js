import axios from 'axios';

const API_BASE_URL = 'http://localhost:9090/api/dashboard';

class DashboardService {
    getDashboardStats() {
        return axios.get(`${API_BASE_URL}/stats`);
    }
}

export default new DashboardService();
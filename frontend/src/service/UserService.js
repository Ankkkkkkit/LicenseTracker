import axios from 'axios';

const API_BASE_URL = 'http://localhost:9090/api';

// --- Axios Interceptor Setup ---
// This automatically adds the token to every request if it exists.
axios.interceptors.request.use(
    config => {
        const token = localStorage.getItem('userToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

const UserService = {
    /**
     * Logs in a user and stores the received JWT token.
     * @param {object} credentials - An object containing email and password.
     * @returns {Promise<string>} A promise that resolves to the JWT token.
     */
    async login(credentials) {
        const response = await axios.post(`${API_BASE_URL}/auth`, credentials);
        const token = response.data; // Assuming the backend returns the token directly

        if (token) {
            // Store the token for future sessions
            localStorage.setItem('userToken', token);
        }
        return token;
    },

    /**
     * Logs the user out by removing the token from storage.
     */
    logout() {
        localStorage.removeItem('userToken');
        // The interceptor will handle not adding the header anymore.
    },

    /**
     * Registers a new user.
     * This request will automatically be authenticated by the axios interceptor.
     * @param {object} userData - The user data for registration.
     */
    async registerUser(userData) {
        const response = await axios.post(`${API_BASE_URL}/users`, userData);
        return response.data;
    },

    getUsers() {
         return axios.get(`${API_BASE_URL}/users`);
     },
 
    updateUser(id, userData) {
         return axios.put(`${API_BASE_URL}/users/${id}`, userData);
     },
 
    deleteUser(id) {
         return axios.delete(`${API_BASE_URL}/users/${id}`);
     },
    getUser(id) {
        return axios.get(`${API_BASE_URL}/users/${id}`);
     },

    /**
     * Checks if a user is currently authenticated.
     * @returns {boolean} True if a token exists, false otherwise.
     */
    isAuthenticated() {
        return localStorage.getItem('userToken') !== null;
    }
};

export default UserService;
import axios from 'axios';

const API_URL = 'http://localhost:9090/api/chat';

const AIAssistantService = {
    sendPrompt(prompt) {
         return axios.post(`${API_URL}/message`, { message: prompt });    }
};

export default AIAssistantService;
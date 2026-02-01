=======
import axios from 'axios';

// Set up axios base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5004';
axios.defaults.baseURL = API_URL;

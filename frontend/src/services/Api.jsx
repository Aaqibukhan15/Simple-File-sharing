import axios from "axios";

const API_URL = 'http://localhost:3000';

const Api = async (data) => {
  try {
    const token = localStorage.getItem('token'); // ✅ Get JWT from localStorage

    let res = await axios.post(`${API_URL}/upload`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': token  // ✅ Send token in headers
      }
    });
    return res.data;
  } catch (error) {
    console.error('Error while calling upload API:', error.message);
    throw error;
  }
};

export default Api;

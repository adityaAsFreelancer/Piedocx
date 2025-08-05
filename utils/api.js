import axios from './axiosInstance';
import { BASE_URL } from './Services';

// ✅ Fetch all tests
export const fetchTests = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/api/all`);
    return res.data.data;
  } catch (error) {
    console.error('Failed to fetch tests:', error);
    throw error;
  }
};

// ✅ Submit a test
export const submitTestToServer = async (testId, userEmail, answers,mobile) => {
  try {
    const res = await axios.post(`${BASE_URL}/api/submit`, {
      testId,
      userEmail,
      answers,
      mobile,
    });
    return res.data;
  } catch (error) {
    console.error('Test submission failed:', error?.response?.data || error.message);
    return {
      code: 400,
      message: 'Submission failed',
    };
  }
};

// ✅ Fetch test submissions filtered by email
export const fetchSubmissions = async (email) => {
  try {
    const res = await axios.get(`${BASE_URL}/api/submissions?email=${email}`);
    return res.data;
  } catch (error) {
    console.error('Failed to fetch submissions:', error);
    throw error;
  }
};

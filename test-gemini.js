// Simple test to verify Gemini API key
import axios from 'axios';
import 'dotenv/config';

const testGeminiAPI = async () => {
  try {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    
    const requestData = {
      contents: [{
        parts: [{
          text: "Explain how AI works in a few words"
        }]
      }]
    };

    console.log('Sending request to Gemini API...');
    const response = await axios.post(apiUrl, requestData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('Response from Gemini API:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
};

testGeminiAPI();
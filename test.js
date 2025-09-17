// Test file for the career roadmap API
import axios from 'axios';

const testRoadmapGeneration = async () => {
  try {
    console.log('Sending request to API...');
    const response = await axios.post('http://localhost:3000/api/roadmap/generate', {
      currentJobTitle: "Junior Frontend Developer",
      yearsOfExperience: 1,
      skills: [
        { name: "HTML/CSS", level: "Beginner" },
        { name: "JavaScript", level: "Intermediate" }
      ],
      targetJobTitle: "Senior Fullstack Developer",
      targetLevel: "Senior",
      targetDomain: "Fullstack",
      careerGoals: "Become a tech lead in 3 years",
      learningStyle: "Hands-on projects",
      weeklyTimeCommitment: 15
    }, {
      timeout: 30000 // 30 second timeout
    });

    console.log('Success:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response headers:', error.response.headers);
    }
  }
};

testRoadmapGeneration().then(() => {
  console.log('Test completed');
}).catch((error) => {
  console.error('Test failed:', error);
});
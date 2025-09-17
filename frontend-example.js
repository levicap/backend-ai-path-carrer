// Example frontend integration with the Career Roadmap API
async function generateCareerRoadmap() {
  try {
    const response = await fetch('http://localhost:3000/api/roadmap/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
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
      }),
    });

    const data = await response.json();
    
    if (data.success) {
      // Process the roadmap data
      console.log('Career Roadmap:', data.roadmap);
      
      // Example: Display the first phase title
      console.log('Phase 1:', data.roadmap.phases[0].title);
      
      // Example: Display all skills from phase 1
      const phase1Skills = data.roadmap.phases[0].items.filter(item => item.type === 'skill');
      console.log('Phase 1 Skills:', phase1Skills);
    } else {
      console.error('Error generating roadmap:', data.message);
    }
  } catch (error) {
    console.error('Network error:', error);
  }
}

// Call the function to generate a career roadmap
generateCareerRoadmap();
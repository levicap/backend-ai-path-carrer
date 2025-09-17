import axios from 'axios';

class CareerRoadmapController {
  static async generateRoadmap(req, res) {
    try {
      // Extract user data from request body
      const {
        currentJobTitle,
        yearsOfExperience,
        skills,
        targetJobTitle,
        targetLevel,
        targetDomain,
        careerGoals,
        learningStyle,
        weeklyTimeCommitment
      } = req.body;

      // Mock data for testing
      const mockData = {
        currentJobTitle: currentJobTitle || "Frontend Developer",
        yearsOfExperience: yearsOfExperience || 2,
        skills: skills || [
          { name: "HTML/CSS", level: "Intermediate" },
          { name: "JavaScript", level: "Intermediate" },
          { name: "React", level: "Beginner" }
        ],
        targetJobTitle: targetJobTitle || "Senior Fullstack Developer",
        targetLevel: targetLevel || "Senior",
        targetDomain: targetDomain || "Fullstack",
        careerGoals: careerGoals || "Become a technical lead in 3 years",
        learningStyle: learningStyle || "Hands-on projects",
        weeklyTimeCommitment: weeklyTimeCommitment || 10
      };

      // Create the prompt
      const prompt = `You are an expert career advisor and technical mentor. Based on the following user profile, generate a comprehensive, personalized career roadmap to help them transition from their current position to their target role.

Current Position: ${mockData.currentJobTitle}
Years of Experience: ${mockData.yearsOfExperience}
Current Skills with Experience Levels: ${JSON.stringify(mockData.skills)}
Target Role: ${mockData.targetJobTitle}
Target Level: ${mockData.targetLevel}
Target Domain: ${mockData.targetDomain}
Career Goals: ${mockData.careerGoals}
Preferred Learning Style: ${mockData.learningStyle}
Time Commitment: ${mockData.weeklyTimeCommitment} hours/week

Please generate a detailed 4-phase career roadmap with the following structure:

PHASE 1: FOUNDATION BUILDING
Goal: Establish core skills and knowledge required for the target role
- List 3-5 essential skills to master
- For each skill, provide:
  * Specific learning objectives
  * Recommended resources (courses, books, documentation)
  * Estimated time to achieve proficiency
  * Prerequisites

PHASE 2: SKILL DEVELOPMENT
Goal: Deepen expertise in key areas and build practical projects
- List 4-6 advanced skills to develop
- Recommend 2-3 substantial projects to build
- For each project:
  * Description and key features
  * Technologies to use
  * Learning outcomes
  * Estimated duration

PHASE 3: ADVANCED MASTERY
Goal: Develop leadership capabilities and specialized knowledge
- List 3-4 leadership/advanced technical skills
- Recommend specialized certifications or advanced courses
- Suggest ways to contribute to the community (open source, blogging, speaking)

PHASE 4: REAL-WORLD APPLICATION
Goal: Gain practical experience and establish industry presence
- Recommend real-world experience opportunities
- Suggest networking and community engagement activities
- Outline steps to build a professional portfolio

For each phase:
- Provide a clear goal statement
- List 3-6 actionable items
- Include estimated time commitments
- Add specific, measurable outcomes
- Consider the user's preferred learning style and time commitment

Make the roadmap practical, actionable, and tailored to the user's current skill level. Focus on real-world applications rather than theoretical concepts. Ensure each recommendation is specific, with clear next steps.

IMPORTANT: Respond ONLY with a valid JSON object that matches this exact schema:
{
  "phases": [
    {
      "id": 1,
      "title": "Foundation Building",
      "goal": "Establish core skills and knowledge required for your target role",
      "focus": "Build a solid foundation in essential technologies and concepts",
      "estimatedHours": 160,
      "estimatedWeeks": 4,
      "items": [
        {
          "id": "skill-1-0",
          "title": "Master JavaScript Fundamentals",
          "description": "Deepen your JavaScript knowledge with ES6+, async programming, closures, and modern patterns. Master debugging techniques and performance optimization.",
          "type": "skill",
          "priority": "Critical",
          "difficulty": "Intermediate",
          "duration": "4-6 weeks",
          "estimatedHours": 80,
          "prerequisites": ["Programming fundamentals"],
          "skills": ["JavaScript"],
          "completed": false,
          "category": "Technical",
          "resources": [
            {
              "title": "Eloquent JavaScript",
              "type": "book",
              "url": "https://eloquentjavascript.net/",
              "cost": "Free",
              "rating": 4.7,
              "description": "Comprehensive introduction to JavaScript with practical exercises"
            }
          ],
          "phase": 1
        }
      ]
    }
  ],
  "totalEstimatedHours": 750,
  "totalEstimatedWeeks": 19
}

Do not include any other text, markdown, or explanations. Only return the JSON object.`;

      // Call Gemini API directly using the curl approach you specified
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
      
      const requestData = {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      };

      const response = await axios.post(apiUrl, requestData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      // Extract the text response from Gemini
      const roadmapText = response.data.candidates[0].content.parts[0].text;
      
      // Try to parse the response as JSON
      let roadmap;
      try {
        // Clean up the response to extract JSON
        const jsonStart = roadmapText.indexOf('{');
        const jsonEnd = roadmapText.lastIndexOf('}') + 1;
        const jsonString = roadmapText.substring(jsonStart, jsonEnd);
        roadmap = JSON.parse(jsonString);
      } catch (parseError) {
        // If parsing fails, return an error response
        return res.status(500).json({
          success: false,
          message: "Failed to parse roadmap response from Gemini API",
          error: parseError.message,
          rawResponse: roadmapText.substring(0, 200) + "... (truncated)"
        });
      }

      res.status(200).json({
        success: true,
        roadmap: roadmap
      });
    } catch (error) {
      console.error("Error generating career roadmap:", error.response?.data || error.message);
      res.status(500).json({
        success: false,
        message: "Failed to generate career roadmap",
        error: error.response?.data?.error?.message || error.message
      });
    }
  }
}

export default CareerRoadmapController;
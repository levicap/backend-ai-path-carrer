# Career Roadmap Generator API

This API generates personalized career roadmaps using Google's Gemini AI based on user profiles.

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file with your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
4. Start the server:
   ```
   npm start
   ```

## API Endpoints

### Generate Career Roadmap

**POST** `/api/roadmap/generate`

Generates a personalized career roadmap based on user profile data.

#### Request Body

```json
{
  "currentJobTitle": "Frontend Developer",
  "yearsOfExperience": 2,
  "skills": [
    { "name": "HTML/CSS", "level": "Intermediate" },
    { "name": "JavaScript", "level": "Intermediate" },
    { "name": "React", "level": "Beginner" }
  ],
  "targetJobTitle": "Senior Fullstack Developer",
  "targetLevel": "Senior",
  "targetDomain": "Fullstack",
  "careerGoals": "Become a technical lead in 3 years",
  "learningStyle": "Hands-on projects",
  "weeklyTimeCommitment": 10
}
```

#### Response

The API returns a structured JSON object with 4 phases, each containing skills, projects, and resources:

```json
{
  "success": true,
  "roadmap": {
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
            "description": "Deepen your JavaScript knowledge with ES6+, async programming, closures, and modern patterns.",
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
}
```

## Development

- Run in development mode with auto-restart:
  ```
  npm run dev
  ```

## Dependencies

- express: Web framework
- cors: Cross-Origin Resource Sharing middleware
- dotenv: Environment variable management
- axios: HTTP client for API requests

## Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key
- `PORT`: Server port (defaults to 3000)
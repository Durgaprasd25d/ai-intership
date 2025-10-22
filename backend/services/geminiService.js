import axios from "axios"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"

export const generateCareerRecommendations = async (studentProfile) => {
  try {
    const prompt = `
    Based on the following student profile, provide detailed career recommendations:
    
    Student Profile:
    - Skills: ${studentProfile.skills?.join(", ") || "Not specified"}
    - CGPA: ${studentProfile.cgpa || "Not specified"}
    - Projects: ${studentProfile.projects?.length || 0}
    - Certifications: ${studentProfile.certifications?.length || 0}
    - Interests: ${studentProfile.interests?.join(", ") || "Not specified"}
    - Department: ${studentProfile.department}
    
    Please provide:
    1. Top 3 career paths with match percentages
    2. Required skills for each path
    3. Skill gaps to address
    4. Recommended courses or certifications
    5. Estimated time to be job-ready
    6. A detailed improvement roadmap with phases
    
    Format the response as JSON with the following structure:
    {
      "careerPaths": [
        {
          "path": "Career Name",
          "matchPercentage": 85,
          "reasoning": "Why this is a good fit",
          "requiredSkills": ["skill1", "skill2"],
          "skillGaps": ["gap1", "gap2"],
          "recommendedCourses": ["course1", "course2"],
          "estimatedTimeToReady": "3-6 months"
        }
      ],
      "improvementRoadmap": [
        {
          "phase": "Phase 1: Foundation",
          "duration": "1-2 months",
          "actions": ["action1", "action2"],
          "expectedOutcome": "outcome"
        }
      ]
    }
    `

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    const content = response.data.candidates[0].content.parts[0].text
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    return {
      careerPaths: [],
      improvementRoadmap: [],
    }
  } catch (error) {
    console.error("Error generating recommendations:", error)
    throw error
  }
}

export const generateJobMatchAnalysis = async (studentProfile, jobRequirements) => {
  try {
    const prompt = `
    Analyze the match between a student profile and job requirements:
    
    Student Profile:
    - Skills: ${studentProfile.skills?.join(", ") || "Not specified"}
    - CGPA: ${studentProfile.cgpa || "Not specified"}
    - Experience: ${studentProfile.internships?.length || 0} internships
    - Projects: ${studentProfile.projects?.length || 0} projects
    
    Job Requirements:
    - Title: ${jobRequirements.title}
    - Required Skills: ${jobRequirements.requiredSkills?.join(", ") || "Not specified"}
    - Min CGPA: ${jobRequirements.minCGPA || "Not specified"}
    - Description: ${jobRequirements.description}
    
    Provide:
    1. Match score (0-100)
    2. Matching skills
    3. Missing skills
    4. Recommendations to improve chances
    
    Format as JSON:
    {
      "matchScore": 75,
      "matchingSkills": ["skill1", "skill2"],
      "missingSkills": ["skill1"],
      "recommendations": ["recommendation1", "recommendation2"],
      "overallAssessment": "Assessment text"
    }
    `

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    const content = response.data.candidates[0].content.parts[0].text
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    return {
      matchScore: 0,
      matchingSkills: [],
      missingSkills: [],
      recommendations: [],
    }
  } catch (error) {
    console.error("Error analyzing job match:", error)
    throw error
  }
}

export const generateSkillGapAnalysis = async (studentSkills, jobMarketDemand) => {
  try {
    const prompt = `
    Analyze skill gaps in the job market:
    
    Student Skills: ${studentSkills?.join(", ") || "Not specified"}
    
    Current Job Market Demand (Top Skills):
    ${jobMarketDemand?.map((skill) => `- ${skill}`).join("\n") || "Not specified"}
    
    Provide:
    1. Top 5 in-demand skills the student lacks
    2. Priority order for learning
    3. Resources for each skill
    4. Estimated learning time
    
    Format as JSON:
    {
      "skillGaps": [
        {
          "skill": "Skill Name",
          "demand": "High/Medium/Low",
          "priority": 1,
          "resources": ["resource1", "resource2"],
          "estimatedTime": "2-3 weeks"
        }
      ]
    }
    `

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    )

    const content = response.data.candidates[0].content.parts[0].text
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }

    return {
      skillGaps: [],
    }
  } catch (error) {
    console.error("Error analyzing skill gaps:", error)
    throw error
  }
}

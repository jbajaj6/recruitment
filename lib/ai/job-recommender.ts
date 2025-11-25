import OpenAI from 'openai'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

export interface JobRecommendation {
    title: string
    reasoning: string
    industries: string[]
    companies?: string[]
}

export async function generateJobRecommendations(
    resume: {
        skills: string[]
        experience: any[]
        education: any[]
        summary?: string
    },
    preferences: {
        industries: string[]
        roles: string[]
        locations: string[]
    }
): Promise<JobRecommendation[]> {
    try {
        const prompt = `Based on the following candidate profile and preferences, recommend 5-10 specific job roles that would be a great fit.

CANDIDATE PROFILE:
Skills: ${resume.skills.join(', ')}
Summary: ${resume.summary || 'Not provided'}
Experience: ${JSON.stringify(resume.experience, null, 2)}
Education: ${JSON.stringify(resume.education, null, 2)}

PREFERENCES:
Preferred Industries: ${preferences.industries.join(', ')}
Preferred Roles: ${preferences.roles.join(', ')}
Preferred Locations: ${preferences.locations.join(', ')}

Please provide job recommendations in the following JSON format:
{
  "recommendations": [
    {
      "title": "Job Title",
      "reasoning": "Why this role fits the candidate",
      "industries": ["Industry 1", "Industry 2"],
      "companies": ["Example Company 1", "Example Company 2"]
    }
  ]
}

Focus on roles that match their skills and career trajectory.`

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are a career advisor helping candidates find the best job opportunities based on their background and preferences.',
                },
                { role: 'user', content: prompt },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.7,
        })

        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return result.recommendations || []
    } catch (error) {
        console.error('Error generating job recommendations:', error)
        return []
    }
}

export async function suggestAlternativeRoles(
    currentPreferences: {
        roles: string[]
        industries: string[]
    },
    resume: {
        skills: string[]
        experience: any[]
    }
): Promise<{ role: string; reasoning: string }[]> {
    try {
        const prompt = `Based on the candidate's current job search focus and background, suggest 3-5 alternative roles they might not have considered but could be a great fit.

CURRENT FOCUS:
Roles: ${currentPreferences.roles.join(', ')}
Industries: ${currentPreferences.industries.join(', ')}

CANDIDATE BACKGROUND:
Skills: ${resume.skills.join(', ')}
Experience: ${JSON.stringify(resume.experience, null, 2)}

Provide alternative role suggestions in JSON format:
{
  "alternatives": [
    {
      "role": "Alternative Role Name",
      "reasoning": "Why this could be a good fit"
    }
  ]
}

Think creatively about adjacent roles or industries where their skills would transfer well.`

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are a career advisor helping candidates explore alternative career paths based on their skills and experience.',
                },
                { role: 'user', content: prompt },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.8,
        })

        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return result.alternatives || []
    } catch (error) {
        console.error('Error suggesting alternative roles:', error)
        return []
    }
}

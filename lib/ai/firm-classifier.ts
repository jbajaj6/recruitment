import OpenAI from 'openai'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

export interface FirmClassificationResult {
    company: string
    category: 'reach' | 'target' | 'safety'
    reasoning: string
    confidence: number
}

export async function classifyFirms(
    companies: string[],
    resume: {
        skills: string[]
        experience: any[]
        education: any[]
    },
    preferences: {
        industries: string[]
        roles: string[]
    }
): Promise<FirmClassificationResult[]> {
    try {
        const prompt = `You are a career advisor helping a candidate understand their competitiveness for different companies. Classify each company as "reach" (aspirational/difficult), "target" (realistic/good fit), or "safety" (likely to get offers).

CANDIDATE PROFILE:
Skills: ${resume.skills.join(', ')}
Experience: ${JSON.stringify(resume.experience, null, 2)}
Education: ${JSON.stringify(resume.education, null, 2)}

TARGET ROLES/INDUSTRIES:
Roles: ${preferences.roles.join(', ')}
Industries: ${preferences.industries.join(', ')}

COMPANIES TO CLASSIFY:
${companies.join('\n')}

Provide classifications in JSON format:
{
  "classifications": [
    {
      "company": "Company Name",
      "category": "reach|target|safety",
      "reasoning": "Detailed explanation of why this classification",
      "confidence": 0.85
    }
  ]
}

Consider factors like:
- Company selectivity and prestige
- Candidate's qualifications vs typical requirements
- Industry competitiveness
- Educational background alignment
- Experience level match`

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are an experienced career advisor who helps candidates realistically assess their chances at different companies.',
                },
                { role: 'user', content: prompt },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.5,
        })

        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return result.classifications || []
    } catch (error) {
        console.error('Error classifying firms:', error)
        return []
    }
}

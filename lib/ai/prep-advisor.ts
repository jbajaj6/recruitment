import OpenAI from 'openai'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

export interface PrepTimelineItem {
    category: string
    title: string
    description: string
    priority: 'high' | 'medium' | 'low'
    estimatedHours: number
    weekNumber: number
    resources: { name: string; url: string }[]
}

export interface StageRequirements {
    stage: string
    timeframe: string
    skills: string[]
    confidence: string
}

export async function generatePrepTimeline(
    targetRoles: string[],
    targetIndustries: string[],
    currentSkills: string[],
    timelineWeeks: number = 12
): Promise<PrepTimelineItem[]> {
    try {
        const prompt = `Create a detailed ${timelineWeeks}-week technical preparation timeline for a candidate targeting these roles and industries:

TARGET ROLES: ${targetRoles.join(', ')}
TARGET INDUSTRIES: ${targetIndustries.join(', ')}
CURRENT SKILLS: ${currentSkills.join(', ')}

Create a week-by-week preparation plan in JSON format:
{
  "timeline": [
    {
      "category": "Technical Skills|Behavioral|System Design|etc",
      "title": "Short title of what to focus on",
      "description": "Detailed description of what to study/practice",
      "priority": "high|medium|low",
      "estimatedHours": 10,
      "weekNumber": 1,
      "resources": [
        {"name": "LeetCode", "url": "https://leetcode.com/"},
        {"name": "Resource Name", "url": "https://example.com"}
      ]
    }
  ]
}

Consider:
- Technical skills needed (coding, financial modeling, case studies, etc.)
- Common interview formats for these industries
- Building from fundamentals to advanced topics
- Practice problems and mock interviews
- Behavioral preparation
- Industry-specific knowledge`

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are a career coach creating personalized interview preparation timelines.',
                },
                { role: 'user', content: prompt },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.6,
        })

        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return result.timeline || []
    } catch (error) {
        console.error('Error generating prep timeline:', error)
        return []
    }
}

export async function getStageRequirements(
    targetRoles: string[],
    targetIndustries: string[]
): Promise<StageRequirements[]> {
    try {
        const prompt = `For someone targeting ${targetRoles.join(', ')} roles in ${targetIndustries.join(', ')}, what should they be confident about at each stage of the recruitment process?

Provide stage-by-stage requirements in JSON format:
{
  "stages": [
    {
      "stage": "Application Stage",
      "timeframe": "Week 1-2",
      "skills": ["Resume writing", "Cover letter", "Networking"],
      "confidence": "Should be confident in articulating your value proposition and tailoring applications"
    }
  ]
}

Include typical stages like: Application, Phone Screen, Technical Interview, Behavioral Interview, Final Round, etc.`

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are a recruitment expert explaining what candidates need to know at each stage.',
                },
                { role: 'user', content: prompt },
            ],
            response_format: { type: 'json_object' },
            temperature: 0.5,
        })

        const result = JSON.parse(completion.choices[0].message.content || '{}')
        return result.stages || []
    } catch (error) {
        console.error('Error getting stage requirements:', error)
        return []
    }
}

// Pre-defined resource links by industry/role type
export const PREP_RESOURCES = {
    'Software Engineering': [
        { name: 'LeetCode', url: 'https://leetcode.com/' },
        { name: 'NeetCode', url: 'https://neetcode.io/' },
        { name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
        { name: 'Cracking the Coding Interview', url: 'https://www.crackingthecodinginterview.com/' },
    ],
    'Investment Banking': [
        { name: 'Wall Street Oasis', url: 'https://www.wallstreetoasis.com/' },
        { name: 'Mergers & Inquisitions', url: 'https://mergersandinquisitions.com/' },
        { name: 'Breaking Into Wall Street', url: 'https://breakingintowallstreet.com/' },
    ],
    'Consulting': [
        { name: 'Case Interview Prep', url: 'https://www.caseinterview.com/' },
        { name: 'Management Consulted', url: 'https://managementconsulted.com/' },
        { name: 'Victor Cheng', url: 'https://www.caseinterview.com/' },
    ],
    'Product Management': [
        { name: 'Cracking the PM Interview', url: 'https://www.crackingthepminterview.com/' },
        { name: 'Product School', url: 'https://productschool.com/' },
        { name: 'Exponent', url: 'https://www.tryexponent.com/' },
    ],
}

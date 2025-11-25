import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { generateJobRecommendations } from '@/lib/ai/job-recommender'

export async function GET() {
    try {
        // Get resume and preferences
        const resume = await prisma.resume.findFirst({
            orderBy: { uploadedAt: 'desc' },
        })

        const preferences = await prisma.jobPreference.findFirst({
            orderBy: { createdAt: 'desc' },
        })

        if (!resume || !preferences) {
            return NextResponse.json({ recommendations: [] })
        }

        // Parse stored JSON
        const resumeData = {
            skills: JSON.parse(resume.skills),
            experience: JSON.parse(resume.experience),
            education: JSON.parse(resume.education),
            summary: resume.summary || '',
        }

        const preferencesData = {
            industries: JSON.parse(preferences.industries),
            roles: JSON.parse(preferences.roles),
            locations: JSON.parse(preferences.locations),
        }

        // Generate recommendations using AI
        const recommendations = await generateJobRecommendations(resumeData, preferencesData)

        return NextResponse.json({ recommendations })
    } catch (error) {
        console.error('Error generating job recommendations:', error)
        return NextResponse.json({ error: 'Failed to generate recommendations', recommendations: [] }, { status: 500 })
    }
}

import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { suggestAlternativeRoles } from '@/lib/ai/job-recommender'

export async function GET() {
    try {
        const resume = await prisma.resume.findFirst({
            orderBy: { uploadedAt: 'desc' },
        })

        const preferences = await prisma.jobPreference.findFirst({
            orderBy: { createdAt: 'desc' },
        })

        if (!resume || !preferences) {
            return NextResponse.json({ alternatives: [] })
        }

        const resumeData = {
            skills: JSON.parse(resume.skills),
            experience: JSON.parse(resume.experience),
        }

        const preferencesData = {
            roles: JSON.parse(preferences.roles),
            industries: JSON.parse(preferences.industries),
        }

        const alternatives = await suggestAlternativeRoles(preferencesData, resumeData)

        return NextResponse.json({ alternatives })
    } catch (error) {
        console.error('Error suggesting alternatives:', error)
        return NextResponse.json({ error: 'Failed to suggest alternatives', alternatives: [] }, { status: 500 })
    }
}

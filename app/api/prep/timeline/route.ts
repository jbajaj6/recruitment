import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { generatePrepTimeline } from '@/lib/ai/prep-advisor'

export async function GET() {
    try {
        const resume = await prisma.resume.findFirst({
            orderBy: { uploadedAt: 'desc' },
        })

        const preferences = await prisma.jobPreference.findFirst({
            orderBy: { createdAt: 'desc' },
        })

        if (!resume || !preferences) {
            return NextResponse.json({ timeline: [] })
        }

        const targetRoles = JSON.parse(preferences.roles)
        const targetIndustries = JSON.parse(preferences.industries)
        const currentSkills = JSON.parse(resume.skills)

        const timeline = await generatePrepTimeline(targetRoles, targetIndustries, currentSkills)

        return NextResponse.json({ timeline })
    } catch (error) {
        console.error('Error generating timeline:', error)
        return NextResponse.json({ error: 'Failed to generate timeline', timeline: [] }, { status: 500 })
    }
}

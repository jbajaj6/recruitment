import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getStageRequirements } from '@/lib/ai/prep-advisor'

export async function GET() {
    try {
        const preferences = await prisma.jobPreference.findFirst({
            orderBy: { createdAt: 'desc' },
        })

        if (!preferences) {
            return NextResponse.json({ stages: [] })
        }

        const targetRoles = JSON.parse(preferences.roles)
        const targetIndustries = JSON.parse(preferences.industries)

        const stages = await getStageRequirements(targetRoles, targetIndustries)

        return NextResponse.json({ stages })
    } catch (error) {
        console.error('Error getting stage requirements:', error)
        return NextResponse.json({ error: 'Failed to get stage requirements', stages: [] }, { status: 500 })
    }
}

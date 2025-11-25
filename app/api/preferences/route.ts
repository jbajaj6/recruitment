import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const preferences = await prisma.jobPreference.create({
            data: {
                industries: JSON.stringify(data.industries || []),
                roles: JSON.stringify(data.roles || []),
                locations: JSON.stringify(data.locations || []),
                jobTypes: JSON.stringify(data.jobTypes || []),
                salaryMin: data.salaryMin || null,
                salaryMax: data.salaryMax || null,
                remote: data.remote || false,
            },
        })

        return NextResponse.json({ success: true, preferences })
    } catch (error) {
        console.error('Error saving preferences:', error)
        return NextResponse.json({ error: 'Failed to save preferences' }, { status: 500 })
    }
}

export async function GET() {
    try {
        const preferences = await prisma.jobPreference.findFirst({
            orderBy: { createdAt: 'desc' },
        })

        if (!preferences) {
            return NextResponse.json({ preferences: null })
        }

        return NextResponse.json({
            preferences: {
                ...preferences,
                industries: JSON.parse(preferences.industries),
                roles: JSON.parse(preferences.roles),
                locations: JSON.parse(preferences.locations),
                jobTypes: JSON.parse(preferences.jobTypes),
            },
        })
    } catch (error) {
        console.error('Error fetching preferences:', error)
        return NextResponse.json({ error: 'Failed to fetch preferences' }, { status: 500 })
    }
}

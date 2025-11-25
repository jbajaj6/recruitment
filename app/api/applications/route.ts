import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const application = await prisma.application.create({
            data: {
                jobId: data.jobId,
                status: data.status || 'applied',
                appliedDate: new Date(),
                notes: data.notes || null,
                resumeVersion: data.resumeVersion || null,
                coverLetter: data.coverLetter || null,
                referralContact: data.referralContact || null,
            },
        })

        return NextResponse.json({ success: true, application })
    } catch (error) {
        console.error('Error creating application:', error)
        return NextResponse.json({ error: 'Failed to create application' }, { status: 500 })
    }
}

export async function GET() {
    try {
        const applications = await prisma.application.findMany({
            include: {
                job: true,
            },
            orderBy: { appliedDate: 'desc' },
        })

        return NextResponse.json({ applications })
    } catch (error) {
        console.error('Error fetching applications:', error)
        return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 })
    }
}

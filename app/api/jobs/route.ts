import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
    try {
        const jobs = await prisma.job.findMany({
            include: {
                applications: {
                    select: { id: true, status: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        })

        return NextResponse.json({ jobs })
    } catch (error) {
        console.error('Error fetching jobs:', error)
        return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const job = await prisma.job.create({
            data: {
                title: data.title,
                company: data.company,
                industry: data.industry || null,
                location: data.location || null,
                description: data.description || null,
                requirements: data.requirements ? JSON.stringify(data.requirements) : null,
                salaryRange: data.salaryRange || null,
                jobType: data.jobType || null,
                url: data.url || null,
                source: data.source || 'manual',
                postedDate: data.postedDate ? new Date(data.postedDate) : null,
                deadlineDate: data.deadlineDate ? new Date(data.deadlineDate) : null,
                notes: data.notes || null,
            },
        })

        return NextResponse.json({ success: true, job })
    } catch (error) {
        console.error('Error creating job:', error)
        return NextResponse.json({ error: 'Failed to create job' }, { status: 500 })
    }
}

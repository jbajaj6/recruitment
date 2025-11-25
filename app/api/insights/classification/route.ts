import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { classifyFirms } from '@/lib/ai/firm-classifier'

export async function GET() {
    try {
        const classifications = await prisma.firmClassification.findMany({
            orderBy: { createdAt: 'desc' },
        })

        // If no classifications exist, generate them from jobs
        if (classifications.length === 0) {
            const jobs = await prisma.job.findMany()
            const resume = await prisma.resume.findFirst({
                orderBy: { uploadedAt: 'desc' },
            })
            const preferences = await prisma.jobPreference.findFirst({
                orderBy: { createdAt: 'desc' },
            })

            if (jobs.length > 0 && resume && preferences) {
                const companies = jobs.map(j => j.company)

                const resumeData = {
                    skills: JSON.parse(resume.skills),
                    experience: JSON.parse(resume.experience),
                    education: JSON.parse(resume.education),
                }

                const preferencesData = {
                    industries: JSON.parse(preferences.industries),
                    roles: JSON.parse(preferences.roles),
                }

                const aiClassifications = await classifyFirms(companies, resumeData, preferencesData)

                // Save to database
                const created = await Promise.all(
                    aiClassifications.map((c) =>
                        prisma.firmClassification.create({
                            data: {
                                company: c.company,
                                category: c.category,
                                reasoning: c.reasoning,
                                confidence: c.confidence,
                                userSet: false,
                            },
                        })
                    )
                )

                return NextResponse.json({ classifications: created })
            }
        }

        return NextResponse.json({ classifications })
    } catch (error) {
        console.error('Error fetching classifications:', error)
        return NextResponse.json({ error: 'Failed to fetch classifications', classifications: [] }, { status: 500 })
    }
}

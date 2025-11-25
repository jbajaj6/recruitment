import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { parseResumePDF, parseResumeText } from '@/lib/parsers/resume-parser'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('resume') as File
        const linkedinUrl = formData.get('linkedinUrl') as string

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        // Read file content
        const buffer = Buffer.from(await file.arrayBuffer())

        // Parse based on file type
        let parsedResume
        if (file.name.endsWith('.pdf')) {
            parsedResume = await parseResumePDF(buffer)
        } else {
            const text = buffer.toString('utf-8')
            parsedResume = await parseResumeText(text)
        }

        // Save to database
        const resume = await prisma.resume.create({
            data: {
                fileName: file.name,
                fileContent: buffer.toString('utf-8').slice(0, 10000), // Store first 10k chars
                skills: JSON.stringify(parsedResume.skills),
                experience: JSON.stringify(parsedResume.experience),
                education: JSON.stringify(parsedResume.education),
                summary: parsedResume.summary,
                linkedinUrl: linkedinUrl || null,
            },
        })

        return NextResponse.json({ success: true, resume })
    } catch (error) {
        console.error('Error uploading resume:', error)
        return NextResponse.json({ error: 'Failed to process resume' }, { status: 500 })
    }
}

export async function GET() {
    try {
        const resume = await prisma.resume.findFirst({
            orderBy: { uploadedAt: 'desc' },
        })

        return NextResponse.json({ resume })
    } catch (error) {
        console.error('Error fetching resume:', error)
        return NextResponse.json({ error: 'Failed to fetch resume' }, { status: 500 })
    }
}

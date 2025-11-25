import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { parseICSFile } from '@/lib/parsers/calendar-parser'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        const buffer = Buffer.from(await file.arrayBuffer())
        const content = buffer.toString('utf-8')

        const events = parseICSFile(content)

        // Bulk insert events
        const created = await Promise.all(
            events.map((event) =>
                prisma.calendarEvent.create({
                    data: {
                        title: event.title,
                        description: event.description || null,
                        startTime: event.startTime,
                        endTime: event.endTime || null,
                        location: event.location || null,
                        eventType: 'other',
                        url: event.url || null,
                    },
                })
            )
        )

        return NextResponse.json({ success: true, count: created.length })
    } catch (error) {
        console.error('Error importing calendar:', error)
        return NextResponse.json({ error: 'Failed to import calendar' }, { status: 500 })
    }
}

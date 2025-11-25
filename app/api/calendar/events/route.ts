import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
    try {
        const events = await prisma.calendarEvent.findMany({
            where: {
                startTime: {
                    gte: new Date(),
                }
            },
            orderBy: { startTime: 'asc' },
        })

        return NextResponse.json({ events })
    } catch (error) {
        console.error('Error fetching events:', error)
        return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const event = await prisma.calendarEvent.create({
            data: {
                title: data.title,
                description: data.description || null,
                startTime: new Date(data.startTime),
                endTime: data.endTime ? new Date(data.endTime) : null,
                location: data.location || null,
                eventType: data.eventType || 'other',
                url: data.url || null,
                notes: data.notes || null,
            },
        })

        return NextResponse.json({ success: true, event })
    } catch (error) {
        console.error('Error creating event:', error)
        return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
    }
}

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
    try {
        const contacts = await prisma.networkContact.findMany({
            include: {
                _count: {
                    select: { networkingActivities: true }
                }
            },
            orderBy: { createdAt: 'desc' },
        })

        return NextResponse.json({ contacts })
    } catch (error) {
        console.error('Error fetching contacts:', error)
        return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const data = await request.json()

        const contact = await prisma.networkContact.create({
            data: {
                name: data.name,
                title: data.title || null,
                company: data.company || null,
                industry: data.industry || null,
                email: data.email || null,
                phone: data.phone || null,
                linkedinUrl: data.linkedinUrl || null,
                notes: data.notes || null,
                relationship: data.relationship || null,
                connectionStrength: data.connectionStrength || null,
            },
        })

        return NextResponse.json({ success: true, contact })
    } catch (error) {
        console.error('Error creating contact:', error)
        return NextResponse.json({ error: 'Failed to create contact' }, { status: 500 })
    }
}

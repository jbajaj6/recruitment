import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { parseNetworkingExcel } from '@/lib/parsers/excel-parser'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        const buffer = Buffer.from(await file.arrayBuffer())
        const content = buffer.toString('utf-8')

        const entries = parseNetworkingExcel(content)

        // Bulk insert contacts
        const contacts = await Promise.all(
            entries.map((entry) =>
                prisma.networkContact.create({
                    data: {
                        name: entry.name,
                        title: entry.title || null,
                        company: entry.company || null,
                        industry: entry.industry || null,
                        email: entry.email || null,
                        phone: entry.phone || null,
                        linkedinUrl: entry.linkedinUrl || null,
                        notes: entry.notes || null,
                        relationship: entry.relationship || null,
                    },
                })
            )
        )

        return NextResponse.json({ success: true, count: contacts.length })
    } catch (error) {
        console.error('Error importing contacts:', error)
        return NextResponse.json({ error: 'Failed to import contacts' }, { status: 500 })
    }
}

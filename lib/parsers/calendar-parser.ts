import ICAL from 'ical.js'

export interface CalendarEventData {
    title: string
    description?: string
    startTime: Date
    endTime?: Date
    location?: string
    url?: string
}

export function parseICSFile(icsContent: string): CalendarEventData[] {
    try {
        const jcalData = ICAL.parse(icsContent)
        const comp = new ICAL.Component(jcalData)
        const vevents = comp.getAllSubcomponents('vevent')

        const events: CalendarEventData[] = vevents.map((vevent) => {
            const event = new ICAL.Event(vevent)

            return {
                title: event.summary || 'Untitled Event',
                description: event.description || undefined,
                startTime: event.startDate.toJSDate(),
                endTime: event.endDate?.toJSDate() || undefined,
                location: event.location || undefined,
                url: vevent.getFirstPropertyValue('url') || undefined,
            }
        })

        return events
    } catch (error) {
        console.error('Error parsing ICS file:', error)
        throw new Error('Failed to parse calendar file')
    }
}

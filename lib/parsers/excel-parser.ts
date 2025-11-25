import Papa from 'papaparse'

export interface NetworkingEntry {
    name: string
    title?: string
    company?: string
    industry?: string
    email?: string
    phone?: string
    linkedinUrl?: string
    notes?: string
    relationship?: string
    lastContact?: Date
}

export function parseNetworkingExcel(fileContent: string): NetworkingEntry[] {
    try {
        const result = Papa.parse(fileContent, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header: string) => {
                // Normalize header names
                const normalized = header.toLowerCase().trim()
                const mapping: Record<string, string> = {
                    'name': 'name',
                    'full name': 'name',
                    'contact name': 'name',
                    'title': 'title',
                    'job title': 'title',
                    'position': 'title',
                    'company': 'company',
                    'organization': 'company',
                    'industry': 'industry',
                    'sector': 'industry',
                    'email': 'email',
                    'email address': 'email',
                    'phone': 'phone',
                    'phone number': 'phone',
                    'linkedin': 'linkedinUrl',
                    'linkedin url': 'linkedinUrl',
                    'notes': 'notes',
                    'relationship': 'relationship',
                    'connection': 'relationship',
                    'last contact': 'lastContact',
                    'last contacted': 'lastContact',
                }
                return mapping[normalized] || normalized
            }
        })

        const entries: NetworkingEntry[] = result.data.map((row: any) => ({
            name: row.name || '',
            title: row.title || undefined,
            company: row.company || undefined,
            industry: row.industry || undefined,
            email: row.email || undefined,
            phone: row.phone || undefined,
            linkedinUrl: row.linkedinUrl || undefined,
            notes: row.notes || undefined,
            relationship: row.relationship || undefined,
            lastContact: row.lastContact ? new Date(row.lastContact) : undefined,
        })).filter(entry => entry.name) // Only include entries with a name

        return entries
    } catch (error) {
        console.error('Error parsing networking Excel:', error)
        throw new Error('Failed to parse networking data')
    }
}

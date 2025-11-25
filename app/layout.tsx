import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Recruitment Organizer',
    description: 'AI-powered recruitment tracking and career optimization platform',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
    const pathname = usePathname()

    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: '📊' },
        { href: '/jobs', label: 'Jobs', icon: '💼' },
        { href: '/networking', label: 'Networking', icon: '🤝' },
        { href: '/calendar', label: 'Calendar', icon: '📅' },
        { href: '/insights', label: 'Insights', icon: '💡' },
        { href: '/prep', label: 'Prep', icon: '📚' },
    ]

    return (
        <nav style={{
            background: 'var(--bg-primary)',
            borderBottom: '1px solid var(--border-color)',
            padding: 'var(--space-4) 0',
            position: 'sticky',
            top: 0,
            zIndex: 'var(--z-sticky)',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)'
        }}>
            <div className="container flex justify-between items-center">
                <Link href="/dashboard" style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, var(--primary-600), var(--accent-600))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    Recruitment Organizer
                </Link>

                <div className="flex gap-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="btn btn-sm"
                                style={{
                                    background: isActive ? 'linear-gradient(135deg, var(--primary-600), var(--accent-600))' : 'transparent',
                                    color: isActive ? 'white' : 'var(--text-secondary)',
                                    boxShadow: isActive ? 'var(--shadow-md)' : 'none'
                                }}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}

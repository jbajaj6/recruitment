import Link from 'next/link'

export default function HomePage() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Hero Section */}
            <div className="flex-1 container flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
                minHeight: '100vh',
                color: 'white'
            }}>
                <div className="text-center animate-fade-in" style={{ maxWidth: '800px' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: 'var(--space-6)', color: 'white' }}>
                        Master Your Recruitment Journey
                    </h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: 'var(--space-8)', color: 'rgba(255,255,255,0.9)' }}>
                        AI-powered platform to organize your job search, track applications, manage networking, and optimize your technical preparation.
                    </p>

                    <div className="flex gap-4 justify-center">
                        <Link href="/setup" className="btn btn-lg" style={{
                            background: 'white',
                            color: '#8b5cf6',
                            boxShadow: 'var(--shadow-xl)'
                        }}>
                            Get Started
                        </Link>
                        <Link href="/dashboard" className="btn btn-lg btn-secondary" style={{
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            border: '2px solid white'
                        }}>
                            View Dashboard
                        </Link>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-3 gap-6" style={{ marginTop: 'var(--space-16)' }}>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>🎯</div>
                            <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)' }}>AI Recommendations</h3>
                            <p style={{ fontSize: '0.9375rem', marginBottom: 0 }}>
                                Get personalized job recommendations and firm classifications
                            </p>
                        </div>

                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>🤝</div>
                            <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)' }}>Networking Tracker</h3>
                            <p style={{ fontSize: '0.9375rem', marginBottom: 0 }}>
                                Manage contacts and track all networking activities
                            </p>
                        </div>

                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>📚</div>
                            <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)' }}>Prep Timeline</h3>
                            <p style={{ fontSize: '0.9375rem', marginBottom: 0 }}>
                                Structured technical preparation with curated resources
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

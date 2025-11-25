import Navigation from '@/components/Navigation'
import { prisma } from '@/lib/db'

export default async function DashboardPage() {
    // Fetch dashboard statistics
    const [
        resumeCount,
        jobCount,
        applicationCount,
        contactCount,
        upcomingEvents
    ] = await Promise.all([
        prisma.resume.count(),
        prisma.job.count(),
        prisma.application.count(),
        prisma.networkContact.count(),
        prisma.calendarEvent.findMany({
            where: {
                startTime: {
                    gte: new Date(),
                }
            },
            take: 5,
            orderBy: {
                startTime: 'asc'
            }
        })
    ])

    const recentApplications = await prisma.application.findMany({
        take: 5,
        orderBy: { appliedDate: 'desc' },
        include: { job: true }
    })

    const hasCompletedSetup = resumeCount > 0

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                {!hasCompletedSetup && (
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, var(--primary-50), var(--accent-50))',
                        border: '2px solid var(--primary-200)',
                        marginBottom: 'var(--space-8)'
                    }}>
                        <h3>👋 Welcome! Let's get you set up</h3>
                        <p style={{ marginBottom: 'var(--space-4)' }}>
                            Upload your resume and set your preferences to get personalized AI recommendations.
                        </p>
                        <a href="/setup" className="btn btn-primary">Start Setup</a>
                    </div>
                )}

                <h1 style={{ marginBottom: 'var(--space-6)' }}>Dashboard</h1>

                {/* Stats Grid */}
                <div className="grid grid-cols-4" style={{ gap: 'var(--space-6)', marginBottom: 'var(--space-10)' }}>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary-600)' }}>
                            {jobCount}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Jobs Tracked</div>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-600)' }}>
                            {applicationCount}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Applications</div>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--success)' }}>
                            {contactCount}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Contacts</div>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--warning)' }}>
                            {upcomingEvents.length}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Upcoming Events</div>
                    </div>
                </div>

                <div className="grid grid-cols-2" style={{ gap: 'var(--space-8)' }}>
                    {/* Recent Applications */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-4)' }}>Recent Applications</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {recentApplications.length === 0 ? (
                                <div className="card">
                                    <p style={{ marginBottom: 0, textAlign: 'center' }}>
                                        No applications yet. <a href="/jobs">Browse jobs</a> to get started!
                                    </p>
                                </div>
                            ) : (
                                recentApplications.map((app) => (
                                    <div key={app.id} className="card card-interactive">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h4 style={{ fontSize: '1.0625rem', marginBottom: 'var(--space-1)' }}>
                                                    {app.job.title}
                                                </h4>
                                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                                                    {app.job.company}
                                                </div>
                                            </div>
                                            <span className="badge badge-primary">{app.status}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Upcoming Events */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-4)' }}>Upcoming Events</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {upcomingEvents.length === 0 ? (
                                <div className="card">
                                    <p style={{ marginBottom: 0, textAlign: 'center' }}>
                                        No upcoming events. <a href="/calendar">Add events</a> to stay organized!
                                    </p>
                                </div>
                            ) : (
                                upcomingEvents.map((event) => (
                                    <div key={event.id} className="card">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h4 style={{ fontSize: '1.0625rem', marginBottom: 'var(--space-1)' }}>
                                                    {event.title}
                                                </h4>
                                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                                    {new Date(event.startTime).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: 'numeric',
                                                        minute: '2-digit'
                                                    })}
                                                </div>
                                            </div>
                                            <span className="badge badge-gray">{event.eventType}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div style={{ marginTop: 'var(--space-10)' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-4)' }}>Quick Actions</h2>
                    <div className="grid grid-cols-4" style={{ gap: 'var(--space-4)' }}>
                        <a href="/jobs?action=add" className="card card-interactive" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>➕</div>
                            <div style={{ fontWeight: 600 }}>Add Job</div>
                        </a>

                        <a href="/networking?action=add" className="card card-interactive" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>👤</div>
                            <div style={{ fontWeight: 600 }}>Add Contact</div>
                        </a>

                        <a href="/calendar?action=import" className="card card-interactive" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>📥</div>
                            <div style={{ fontWeight: 600 }}>Import Calendar</div>
                        </a>

                        <a href="/insights" className="card card-interactive" style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>🎯</div>
                            <div style={{ fontWeight: 600 }}>View Insights</div>
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

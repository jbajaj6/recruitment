'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'

export default function InsightsPage() {
    const [classifications, setClassifications] = useState<any[]>([])
    const [alternatives, setAlternatives] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadInsights()
    }, [])

    const loadInsights = async () => {
        const [classRes, altRes] = await Promise.all([
            fetch('/api/insights/classification'),
            fetch('/api/insights/alternatives')
        ])

        if (classRes.ok) {
            const data = await classRes.json()
            setClassifications(data.classifications)
        }

        if (altRes.ok) {
            const data = await altRes.json()
            setAlternatives(data.alternatives)
        }

        setLoading(false)
    }

    const reachFirms = classifications.filter(c => c.category === 'reach')
    const targetFirms = classifications.filter(c => c.category === 'target')
    const safetyFirms = classifications.filter(c => c.category === 'safety')

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                <h1 style={{ marginBottom: 'var(--space-8)' }}>Career Insights</h1>

                {/* Alternative Roles */}
                {alternatives.length > 0 && (
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, var(--primary-50), var(--accent-50))',
                        marginBottom: 'var(--space-8)'
                    }}>
                        <h2>💡 Roles You Might Not Have Considered</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
                            {alternatives.map((alt, idx) => (
                                <div key={idx} className="card">
                                    <h4>{alt.role}</h4>
                                    <p style={{ marginBottom: 0, fontSize: '0.9375rem' }}>{alt.reasoning}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Firm Classifications */}
                <h2 style={{ marginBottom: 'var(--space-6)' }}>🎯 Reach / Target / Safety Analysis</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                    {/* Reach */}
                    <div>
                        <h3 style={{ color: 'var(--error)', marginBottom: 'var(--space-4)' }}>
                            🚀 Reach ({reachFirms.length})
                        </h3>
                        <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                            {reachFirms.length === 0 ? (
                                <div className="card">
                                    <p style={{ marginBottom: 0, textAlign: 'center' }}>No reach firms classified yet</p>
                                </div>
                            ) : (
                                reachFirms.map((firm) => (
                                    <div key={firm.id} className="card">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4>{firm.company}</h4>
                                                {firm.industry && <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{firm.industry}</div>}
                                            </div>
                                            {firm.userSet && <span className="badge badge-gray">Manual</span>}
                                        </div>
                                        {firm.reasoning && (
                                            <p style={{ marginTop: 'var(--space-3)', fontSize: '0.9375rem', marginBottom: 0 }}>
                                                {firm.reasoning}
                                            </p>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Target */}
                    <div>
                        <h3 style={{ color: 'var(--warning)', marginBottom: 'var(--space-4)' }}>
                            🎯 Target ({targetFirms.length})
                        </h3>
                        <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                            {targetFirms.length === 0 ? (
                                <div className="card">
                                    <p style={{ marginBottom: 0, textAlign: 'center' }}>No target firms classified yet</p>
                                </div>
                            ) : (
                                targetFirms.map((firm) => (
                                    <div key={firm.id} className="card">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4>{firm.company}</h4>
                                                {firm.industry && <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{firm.industry}</div>}
                                            </div>
                                            {firm.userSet && <span className="badge badge-gray">Manual</span>}
                                        </div>
                                        {firm.reasoning && (
                                            <p style={{ marginTop: 'var(--space-3)', fontSize: '0.9375rem', marginBottom: 0 }}>
                                                {firm.reasoning}
                                            </p>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Safety */}
                    <div>
                        <h3 style={{ color: 'var(--success)', marginBottom: 'var(--space-4)' }}>
                            ✅ Safety ({safetyFirms.length})
                        </h3>
                        <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                            {safetyFirms.length === 0 ? (
                                <div className="card">
                                    <p style={{ marginBottom: 0, textAlign: 'center' }}>No safety firms classified yet</p>
                                </div>
                            ) : (
                                safetyFirms.map((firm) => (
                                    <div key={firm.id} className="card">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4>{firm.company}</h4>
                                                {firm.industry && <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{firm.industry}</div>}
                                            </div>
                                            {firm.userSet && <span className="badge badge-gray">Manual</span>}
                                        </div>
                                        {firm.reasoning && (
                                            <p style={{ marginTop: 'var(--space-3)', fontSize: '0.9375rem', marginBottom: 0 }}>
                                                {firm.reasoning}
                                            </p>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {classifications.length === 0 && !loading && (
                    <div className="card text-center" style={{ marginTop: 'var(--space-8)' }}>
                        <p>Add some jobs to get AI-powered firm classifications!</p>
                        <a href="/jobs" className="btn btn-primary" style={{ marginTop: 'var(--space-4)' }}>
                            Go to Jobs
                        </a>
                    </div>
                )}
            </div>
        </>
    )
}

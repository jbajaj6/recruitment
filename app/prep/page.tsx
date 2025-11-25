'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import { PREP_RESOURCES } from '@/lib/ai/prep-advisor'

export default function PrepPage() {
    const [timeline, setTimeline] = useState<any[]>([])
    const [stages, setStages] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadPrepPlan()
    }, [])

    const loadPrepPlan = async () => {
        const [timelineRes, stagesRes] = await Promise.all([
            fetch('/api/prep/timeline'),
            fetch('/api/prep/stages')
        ])

        if (timelineRes.ok) {
            const data = await timelineRes.json()
            setTimeline(data.timeline)
        }

        if (stagesRes.ok) {
            const data = await stagesRes.json()
            setStages(data.stages)
        }

        setLoading(false)
    }

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                <h1 style={{ marginBottom: 'var(--space-8)' }}>Technical Preparation</h1>

                {/* Resources by Category */}
                <div className="card" style={{ marginBottom: 'var(--space-8)', background: 'linear-gradient(135deg, var(--primary-50), var(--accent-50))' }}>
                    <h2>📚 Recommended Resources</h2>
                    <div className="grid grid-cols-2" style={{ gap: 'var(--space-6)', marginTop: 'var(--space-4)' }}>
                        {Object.entries(PREP_RESOURCES).map(([category, resources]) => (
                            <div key={category}>
                                <h4 style={{ marginBottom: 'var(--space-3)' }}>{category}</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                    {resources.map((resource: any) => (
                                        <a
                                            key={resource.name}
                                            href={resource.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-sm btn-secondary"
                                            style={{ justifyContent: 'flex-start' }}
                                        >
                                            🔗 {resource.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stage Requirements */}
                {stages.length > 0 && (
                    <div style={{ marginBottom: 'var(--space-10)' }}>
                        <h2 style={{ marginBottom: 'var(--space-6)' }}>📋 What You Should Know At Each Stage</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {stages.map((stage, idx) => (
                                <div key={idx} className="card">
                                    <div className="flex justify-between items-start">
                                        <h3 style={{ fontSize: '1.125rem' }}>{stage.stage}</h3>
                                        {stage.timeframe && (
                                            <span className="badge badge-primary">{stage.timeframe}</span>
                                        )}
                                    </div>
                                    {stage.skills && stage.skills.length > 0 && (
                                        <div style={{ marginTop: 'var(--space-3)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                                            {stage.skills.map((skill: string, idx: number) => (
                                                <span key={idx} className="badge badge-gray">{skill}</span>
                                            ))}
                                        </div>
                                    )}
                                    {stage.confidence && (
                                        <p style={{ marginTop: 'var(--space-3)', marginBottom: 0, fontSize: '0.9375rem' }}>
                                            {stage.confidence}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Preparation Timeline */}
                {timeline.length > 0 && (
                    <div>
                        <h2 style={{ marginBottom: 'var(--space-6)' }}>🗓️ Your Preparation Timeline</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                            {timeline.map((item, idx) => (
                                <div key={idx} className="card">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="flex gap-2 items-center" style={{ marginBottom: 'var(--space-2)' }}>
                                                <span className="badge badge-primary">Week {item.weekNumber}</span>
                                                <span className="badge badge-gray">{item.category}</span>
                                                {item.priority === 'high' && (
                                                    <span className="badge badge-error">High Priority</span>
                                                )}
                                            </div>
                                            <h4>{item.title}</h4>
                                            <p style={{ fontSize: '0.9375rem', marginTop: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
                                                {item.description}
                                            </p>
                                            {item.resources && item.resources.length > 0 && (
                                                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                                                    {item.resources.map((resource: any, idx: number) => (
                                                        <a
                                                            key={idx}
                                                            href={resource.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="btn btn-sm btn-ghost"
                                                        >
                                                            🔗 {resource.name}
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                            {item.estimatedHours}h
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {timeline.length === 0 && !loading && (
                    <div className="card text-center">
                        <p>Complete your setup to get a personalized preparation timeline!</p>
                        <a href="/setup" className="btn btn-primary" style={{ marginTop: 'var(--space-4)' }}>
                            Go to Setup
                        </a>
                    </div>
                )}
            </div>
        </>
    )
}

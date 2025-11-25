'use client'

import { useState } from 'react'

interface Job {
    id: string
    title: string
    company: string
    industry?: string
    location?: string
    description?: string
    salaryRange?: string
    jobType?: string
    url?: string
    postedDate?: string
    applications?: Array<{ id: string; status: string }>
}

export default function JobCard({ job, onUpdate }: { job: Job; onUpdate: () => void }) {
    const [showDetails, setShowDetails] = useState(false)
    const hasApplied = job.applications && job.applications.length > 0

    const handleApply = async () => {
        const response = await fetch('/api/applications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ jobId: job.id, status: 'applied' })
        })

        if (response.ok) {
            onUpdate()
        }
    }

    return (
        <div className="card card-interactive">
            <div onClick={() => setShowDetails(!showDetails)} style={{ cursor: 'pointer' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: 'var(--space-3)' }}>
                    <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-1)' }}>{job.title}</h3>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: 'var(--space-2)' }}>
                            {job.company}
                        </div>
                    </div>
                    {hasApplied && (
                        <span className="badge badge-success">Applied</span>
                    )}
                </div>

                <div className="flex gap-2" style={{ marginBottom: 'var(--space-3)' }}>
                    {job.industry && <span className="badge badge-gray">{job.industry}</span>}
                    {job.location && <span className="badge badge-gray">{job.location}</span>}
                    {job.jobType && <span className="badge badge-primary">{job.jobType}</span>}
                </div>

                {job.salaryRange && (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 'var(--space-2)' }}>
                        💰 {job.salaryRange}
                    </div>
                )}
            </div>

            {showDetails && (
                <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-color)' }}>
                    {job.description && (
                        <p style={{ fontSize: '0.9375rem', marginBottom: 'var(--space-4)' }}>
                            {job.description}
                        </p>
                    )}

                    <div className="flex gap-3">
                        {job.url && (
                            <a
                                href={job.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-secondary"
                                onClick={(e) => e.stopPropagation()}
                            >
                                View Posting
                            </a>
                        )}

                        {!hasApplied && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    handleApply()
                                }}
                                className="btn btn-sm btn-primary"
                            >
                                Mark as Applied
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

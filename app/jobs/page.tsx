'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'
import JobCard from '@/components/JobCard'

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
    applications?: Array<{ status: string }>
}

export default function JobsPage() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [recommendations, setRecommendations] = useState<any[]>([])
    const [showAddForm, setShowAddForm] = useState(false)
    const [filter, setFilter] = useState('all') // all, applied, notapplied
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadJobs()
        loadRecommendations()
    }, [])

    const loadJobs = async () => {
        const response = await fetch('/api/jobs')
        if (response.ok) {
            const data = await response.json()
            setJobs(data.jobs)
        }
        setLoading(false)
    }

    const loadRecommendations = async () => {
        const response = await fetch('/api/jobs/recommendations')
        if (response.ok) {
            const data = await response.json()
            setRecommendations(data.recommendations)
        }
    }

    const filteredJobs = jobs.filter(job => {
        if (filter === 'applied') return job.applications && job.applications.length > 0
        if (filter === 'notapplied') return !job.applications || job.applications.length === 0
        return true
    })

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-8)' }}>
                    <h1>Job Board</h1>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="btn btn-primary"
                    >
                        ➕ Add Job
                    </button>
                </div>

                {/* AI Recommendations */}
                {recommendations.length > 0 && (
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, var(--primary-50), var(--accent-50))',
                        marginBottom: 'var(--space-8)'
                    }}>
                        <h3>🎯 AI-Recommended Roles</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                            {recommendations.slice(0, 5).map((rec, idx) => (
                                <div key={idx} className="badge badge-primary" style={{ padding: 'var(--space-2) var(--space-4)' }}>
                                    {rec.title}
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: 'var(--space-4)', marginBottom: 0, fontSize: '0.9375rem' }}>
                            Based on your resume and preferences
                        </p>
                    </div>
                )}

                {/* Filters */}
                <div className="flex gap-3" style={{ marginBottom: 'var(--space-6)' }}>
                    <button
                        onClick={() => setFilter('all')}
                        className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        All Jobs ({jobs.length})
                    </button>
                    <button
                        onClick={() => setFilter('applied')}
                        className={`btn btn-sm ${filter === 'applied' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Applied ({jobs.filter(j => j.applications && j.applications.length > 0).length})
                    </button>
                    <button
                        onClick={() => setFilter('notapplied')}
                        className={`btn btn-sm ${filter === 'notapplied' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Not Applied ({jobs.filter(j => !j.applications || j.applications.length === 0).length})
                    </button>
                </div>

                {/* Jobs Grid */}
                <div className="grid grid-cols-2" style={{ gap: 'var(--space-6)' }}>
                    {loading ? (
                        <div>Loading...</div>
                    ) : filteredJobs.length === 0 ? (
                        <div className="card">
                            <p style={{ textAlign: 'center', marginBottom: 0 }}>
                                No jobs yet. Click "Add Job" to start tracking opportunities!
                            </p>
                        </div>
                    ) : (
                        filteredJobs.map((job) => (
                            <JobCard key={job.id} job={job} onUpdate={loadJobs} />
                        ))
                    )}
                </div>

                {/* Add Job Modal */}
                {showAddForm && (
                    <AddJobModal onClose={() => setShowAddForm(false)} onAdd={loadJobs} />
                )}
            </div>
        </>
    )
}

function AddJobModal({ onClose, onAdd }: { onClose: () => void; onAdd: () => void }) {
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        industry: '',
        location: '',
        description: '',
        salaryRange: '',
        jobType: 'full-time',
        url: '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const response = await fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...formData, source: 'manual' })
        })

        if (response.ok) {
            onAdd()
            onClose()
        }
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 'var(--z-modal)',
            padding: 'var(--space-4)'
        }} onClick={onClose}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
                <h2 style={{ marginBottom: 'var(--space-6)' }}>Add New Job</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Job Title *</label>
                        <input
                            required
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="form-input"
                            placeholder="Senior Software Engineer"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Company *</label>
                        <input
                            required
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="form-input"
                            placeholder="Google"
                        />
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                        <div className="form-group">
                            <label className="form-label">Industry</label>
                            <input
                                type="text"
                                value={formData.industry}
                                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                className="form-input"
                                placeholder="Technology"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="form-input"
                                placeholder="San Francisco, CA"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="form-textarea"
                            placeholder="Job description..."
                        />
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                        <div className="form-group">
                            <label className="form-label">Salary Range</label>
                            <input
                                type="text"
                                value={formData.salaryRange}
                                onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                                className="form-input"
                                placeholder="$120k - $180k"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Job Type</label>
                            <select
                                value={formData.jobType}
                                onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                                className="form-select"
                            >
                                <option value="full-time">Full-time</option>
                                <option value="internship">Internship</option>
                                <option value="contract">Contract</option>
                                <option value="part-time">Part-time</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Application URL</label>
                        <input
                            type="url"
                            value={formData.url}
                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                            className="form-input"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                            Add Job
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'

export default function SetupPage() {
    const [step, setStep] = useState(1)
    const [resumeFile, setResumeFile] = useState<File | null>(null)
    const [linkedinUrl, setLinkedinUrl] = useState('')
    const [preferences, setPreferences] = useState({
        industries: '',
        roles: '',
        locations: '',
        jobTypes: 'full-time',
        salaryMin: '',
        salaryMax: '',
        remote: false
    })

    const handleResumeUpload = async () => {
        if (!resumeFile) return

        const formData = new FormData()
        formData.append('resume', resumeFile)
        formData.append('linkedinUrl', linkedinUrl)

        const response = await fetch('/api/resume/upload', {
            method: 'POST',
            body: formData
        })

        if (response.ok) {
            setStep(2)
        }
    }

    const handlePreferences = async () => {
        const response = await fetch('/api/preferences', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                industries: preferences.industries.split(',').map(s => s.trim()),
                roles: preferences.roles.split(',').map(s => s.trim()),
                locations: preferences.locations.split(',').map(s => s.trim()),
                jobTypes: [preferences.jobTypes],
                salaryMin: preferences.salaryMin ? parseInt(preferences.salaryMin) : null,
                salaryMax: preferences.salaryMax ? parseInt(preferences.salaryMax) : null,
                remote: preferences.remote
            })
        })

        if (response.ok) {
            window.location.href = '/dashboard'
        }
    }

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)', maxWidth: '800px' }}>
                <h1 style={{ marginBottom: 'var(--space-2)' }}>Setup Your Profile</h1>
                <p style={{ marginBottom: 'var(--space-8)', fontSize: '1.125rem' }}>
                    Let's get you started with personalized job recommendations
                </p>

                {/* Progress Steps */}
                <div className="flex gap-4" style={{ marginBottom: 'var(--space-10)' }}>
                    <div style={{
                        flex: 1,
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        background: step >= 1 ? 'linear-gradient(135deg, var(--primary-600), var(--accent-600))' : 'var(--gray-200)',
                        color: step >= 1 ? 'white' : 'var(--text-secondary)',
                        textAlign: 'center',
                        fontWeight: 600
                    }}>
                        1. Resume
                    </div>
                    <div style={{
                        flex: 1,
                        padding: 'var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        background: step >= 2 ? 'linear-gradient(135deg, var(--primary-600), var(--accent-600))' : 'var(--gray-200)',
                        color: step >= 2 ? 'white' : 'var(--text-secondary)',
                        textAlign: 'center',
                        fontWeight: 600
                    }}>
                        2. Preferences
                    </div>
                </div>

                {/* Step 1: Resume Upload */}
                {step === 1 && (
                    <div className="card animate-fade-in">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-6)' }}>Upload Your Resume</h2>

                        <div className="form-group">
                            <label className="form-label">Resume (PDF or Text)</label>
                            <input
                                type="file"
                                accept=".pdf,.txt,.doc,.docx"
                                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">LinkedIn URL (Optional)</label>
                            <input
                                type="url"
                                value={linkedinUrl}
                                onChange={(e) => setLinkedinUrl(e.target.value)}
                                className="form-input"
                                placeholder="https://linkedin.com/in/yourprofile"
                            />
                        </div>

                        <button
                            onClick={handleResumeUpload}
                            disabled={!resumeFile}
                            className="btn btn-primary btn-lg"
                            style={{ width: '100%' }}
                        >
                            Continue
                        </button>
                    </div>
                )}

                {/* Step 2: Preferences */}
                {step === 2 && (
                    <div className="card animate-fade-in">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-6)' }}>Set Your Preferences</h2>

                        <div className="form-group">
                            <label className="form-label">Target Industries (comma-separated)</label>
                            <input
                                type="text"
                                value={preferences.industries}
                                onChange={(e) => setPreferences({ ...preferences, industries: e.target.value })}
                                className="form-input"
                                placeholder="e.g., Technology, Finance, Consulting"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Target Roles (comma-separated)</label>
                            <input
                                type="text"
                                value={preferences.roles}
                                onChange={(e) => setPreferences({ ...preferences, roles: e.target.value })}
                                className="form-input"
                                placeholder="e.g., Software Engineer, Product Manager, Analyst"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Preferred Locations (comma-separated)</label>
                            <input
                                type="text"
                                value={preferences.locations}
                                onChange={(e) => setPreferences({ ...preferences, locations: e.target.value })}
                                className="form-input"
                                placeholder="e.g., New York, San Francisco, Remote"
                            />
                        </div>

                        <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                            <div className="form-group">
                                <label className="form-label">Min Salary ($)</label>
                                <input
                                    type="number"
                                    value={preferences.salaryMin}
                                    onChange={(e) => setPreferences({ ...preferences, salaryMin: e.target.value })}
                                    className="form-input"
                                    placeholder="60000"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Max Salary ($)</label>
                                <input
                                    type="number"
                                    value={preferences.salaryMax}
                                    onChange={(e) => setPreferences({ ...preferences, salaryMax: e.target.value })}
                                    className="form-input"
                                    placeholder="120000"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={preferences.remote}
                                    onChange={(e) => setPreferences({ ...preferences, remote: e.target.checked })}
                                    style={{ width: '18px', height: '18px' }}
                                />
                                <span className="form-label" style={{ marginBottom: 0 }}>Open to Remote Work</span>
                            </label>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setStep(1)}
                                className="btn btn-secondary"
                                style={{ flex: 1 }}
                            >
                                Back
                            </button>
                            <button
                                onClick={handlePreferences}
                                className="btn btn-primary btn-lg"
                                style={{ flex: 2 }}
                            >
                                Complete Setup
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

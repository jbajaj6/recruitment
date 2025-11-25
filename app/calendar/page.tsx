'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'

export default function CalendarPage() {
    const [events, setEvents] = useState<any[]>([])
    const [showImport, setShowImport] = useState(false)
    const [showAddForm, setShowAddForm] = useState(false)

    useEffect(() => {
        loadEvents()
    }, [])

    const loadEvents = async () => {
        const response = await fetch('/api/calendar/events')
        if (response.ok) {
            const data = await response.json()
            setEvents(data.events)
        }
    }

    const groupedEvents = events.reduce((acc: any, event: any) => {
        const date = new Date(event.startTime).toLocaleDateString()
        if (!acc[date]) acc[date] = []
        acc[date].push(event)
        return acc
    }, {})

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-8)' }}>
                    <h1>Calendar</h1>
                    <div className="flex gap-3">
                        <button onClick={() => setShowImport(true)} className="btn btn-secondary">
                            📥 Import ICS
                        </button>
                        <button onClick={() => setShowAddForm(true)} className="btn btn-primary">
                            ➕ Add Event
                        </button>
                    </div>
                </div>

                {/* Upcoming Events */}
                <div>
                    {Object.keys(groupedEvents).length === 0 ? (
                        <div className="card text-center">
                            <p>No events scheduled. Import your calendar or add events manually!</p>
                        </div>
                    ) : (
                        Object.entries(groupedEvents).map(([date, dayEvents]: [string, any]) => (
                            <div key={date} style={{ marginBottom: 'var(--space-8)' }}>
                                <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-600)' }}>{date}</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                                    {dayEvents.map((event: any) => (
                                        <div key={event.id} className="card">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <div className="flex gap-2 items-center" style={{ marginBottom: 'var(--space-2)' }}>
                                                        <h4 style={{ marginBottom: 0 }}>{event.title}</h4>
                                                        <span className="badge badge-primary">{event.eventType}</span>
                                                    </div>
                                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                                        {new Date(event.startTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                                                        {event.endTime && ` - ${new Date(event.endTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`}
                                                    </div>
                                                    {event.location && (
                                                        <div style={{ marginTop: 'var(--space-2)', fontSize: '0.9375rem' }}>
                                                            📍 {event.location}
                                                        </div>
                                                    )}
                                                    {event.description && (
                                                        <p style={{ marginTop: 'var(--space-3)', fontSize: '0.9375rem', marginBottom: 0 }}>
                                                            {event.description}
                                                        </p>
                                                    )}
                                                </div>
                                                {event.url && (
                                                    <a href={event.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary">
                                                        Join
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {showImport && <ImportICSModal onClose={() => setShowImport(false)} onImport={loadEvents} />}
                {showAddForm && <AddEventModal onClose={() => setShowAddForm(false)} onAdd={loadEvents} />}
            </div>
        </>
    )
}

function ImportICSModal({ onClose, onImport }: any) {
    const [file, setFile] = useState<File | null>(null)

    const handleImport = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file) return

        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/calendar/import', {
            method: 'POST',
            body: formData
        })

        if (response.ok) {
            onImport()
            onClose()
        }
    }

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 'var(--z-modal)' }} onClick={onClose}>
            <div className="card" style={{ maxWidth: '500px', width: '100%' }} onClick={(e) => e.stopPropagation()}>
                <h2>Import Calendar</h2>
                <p>Upload an ICS file exported from Google Calendar or other calendar apps.</p>
                <form onSubmit={handleImport}>
                    <div className="form-group">
                        <input type="file" accept=".ics" onChange={(e) => setFile(e.target.files?.[0] || null)} className="form-input" />
                    </div>
                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                        <button type="submit" disabled={!file} className="btn btn-primary" style={{ flex: 1 }}>Import</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

function AddEventModal({ onClose, onAdd }: any) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        location: '',
        eventType: 'interview',
        url: ''
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const response = await fetch('/api/calendar/events', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        if (response.ok) {
            onAdd()
            onClose()
        }
    }

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 'var(--z-modal)' }} onClick={onClose}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
                <h2>Add Event</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Title *</label>
                        <input required type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="form-input" placeholder="Google Interview - Round 1" />
                    </div>
                    <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                        <div className="form-group">
                            <label className="form-label">Start Time *</label>
                            <input required type="datetime-local" value={formData.startTime} onChange={(e) => setFormData({ ...formData, startTime: e.target.value })} className="form-input" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">End Time</label>
                            <input type="datetime-local" value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} className="form-input" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Event Type</label>
                        <select value={formData.eventType} onChange={(e) => setFormData({ ...formData, eventType: e.target.value })} className="form-select">
                            <option value="interview">Interview</option>
                            <option value="deadline">Deadline</option>
                            <option value="networking">Networking</option>
                            <option value="prep">Prep Session</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Location/Meeting Link</label>
                        <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="form-input" placeholder="Zoom link or office address" />
                    </div>
                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Event</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

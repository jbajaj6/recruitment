'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/Navigation'

export default function NetworkingPage() {
    const [contacts, setContacts] = useState<any[]>([])
    const [showAddForm, setShowAddForm] = useState(false)
    const [showImport, setShowImport] = useState(false)

    useEffect(() => {
        loadContacts()
    }, [])

    const loadContacts = async () => {
        const response = await fetch('/api/networking/contacts')
        if (response.ok) {
            const data = await response.json()
            setContacts(data.contacts)
        }
    }

    return (
        <>
            <Navigation />
            <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-8)' }}>
                    <h1>Networking Tracker</h1>
                    <div className="flex gap-3">
                        <button onClick={() => setShowImport(true)} className="btn btn-secondary">
                            📥 Import Excel
                        </button>
                        <button onClick={() => setShowAddForm(true)} className="btn btn-primary">
                            ➕ Add Contact
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-600)' }}>
                            {contacts.length}
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>Total Contacts</div>
                    </div>
                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--success)' }}>
                            {contacts.filter(c => c.connectionStrength === 'strong').length}
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>Strong Connections</div>
                    </div>
                    <div className="card text-center">
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-600)' }}>
                            {contacts.filter(c => c._count?.networkingActivities > 0).length}
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>Active Conversations</div>
                    </div>
                </div>

                {/* Contacts Grid */}
                <div className="grid grid-cols-3" style={{ gap: 'var(--space-4)' }}>
                    {contacts.length === 0 ? (
                        <div className="card">
                            <p style={{ textAlign: 'center', marginBottom: 0 }}>
                                No contacts yet. Add your first contact or import from Excel!
                            </p>
                        </div>
                    ) : (
                        contacts.map((contact) => (
                            <div key={contact.id} className="card card-interactive">
                                <h4 style={{ marginBottom: 'var(--space-2)' }}>{contact.name}</h4>
                                {contact.title && (
                                    <div style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-1)' }}>
                                        {contact.title}
                                    </div>
                                )}
                                {contact.company && (
                                    <div style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
                                        {contact.company}
                                    </div>
                                )}
                                <div className="flex gap-2">
                                    {contact.industry && <span className="badge badge-gray">{contact.industry}</span>}
                                    {contact.relationship && <span className="badge badge-primary">{contact.relationship}</span>}
                                </div>
                                {contact.email && (
                                    <div style={{ marginTop: 'var(--space-3)', fontSize: '0.875rem' }}>
                                        📧 {contact.email}
                                    </div>
                                )}
                                {contact.linkedinUrl && (
                                    <div style={{ marginTop: 'var(--space-2)' }}>
                                        <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary" style={{ width: '100%' }}>
                                            View LinkedIn
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>

                {showAddForm && <AddContactModal onClose={() => setShowAddForm(false)} onAdd={loadContacts} />}
                {showImport && <ImportExcelModal onClose={() => setShowImport(false)} onImport={loadContacts} />}
            </div>
        </>
    )
}

function AddContactModal({ onClose, onAdd }: any) {
    const [formData, setFormData] = useState({
        name: '',
        title: '',
        company: '',
        industry: '',
        email: '',
        phone: '',
        linkedinUrl: '',
        relationship: '',
        notes: ''
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const response = await fetch('/api/networking/contacts', {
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
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 'var(--z-modal)', padding: 'var(--space-4)' }} onClick={onClose}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
                <h2>Add Contact</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Name *</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="form-input" />
                    </div>
                    <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                        <div className="form-group">
                            <label className="form-label">Title</label>
                            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="form-input" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Company</label>
                            <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="form-input" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="form-input" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">LinkedIn URL</label>
                        <input type="url" value={formData.linkedinUrl} onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })} className="form-input" />
                    </div>
                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Contact</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

function ImportExcelModal({ onClose, onImport }: any) {
    const [file, setFile] = useState<File | null>(null)

    const handleImport = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!file) return

        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch('/api/networking/import', {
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
                <h2>Import Networking Contacts</h2>
                <p>Upload an Excel or CSV file with columns: Name, Title, Company, Email, LinkedIn</p>
                <form onSubmit={handleImport}>
                    <div className="form-group">
                        <input type="file" accept=".csv,.xlsx,.xls" onChange={(e) => setFile(e.target.files?.[0] || null)} className="form-input" />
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

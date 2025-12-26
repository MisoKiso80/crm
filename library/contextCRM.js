'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const contextCRM = createContext(undefined)

function generateUUID() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID()
    } else {
        return (Date.now().toString(32) + Math.random().toString(16)).replace(/\./g, '')
    }
}

export const CRMProvider = ({ children }) => {
    const [leads, setLeads] = useState([])
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        async function fetchLeads() {
            try {
                const res = await fetch('/api/leads')
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data) && data.length > 0) {
                        setLeads(data)
                    } else {
                        // Ak sa nenajdú žiadne leady, inicializuje sa s niekoľkými dummy dátami
                        const dummy = [
                            {
                                id: '1',
                                name: 'Alice Johnson',
                                company: 'TechCorp',
                                value: 5000,
                                status: 'New',
                                tags: ['High Priority'],
                                createdAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                                history: [],
                                email: 'alice@techcorp.com'
                            },
                            {
                                id: '2',
                                name: 'Bob Smith',
                                company: 'SmallBiz Inc',
                                value: 1200,
                                status: 'Contacted',
                                tags: ['Warm'],
                                createdAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                                history: [],
                                email: 'bob@smallbiz.com'
                            }
                        ]
                        setLeads(dummy);

                        await fetch('/api/leads', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(dummy)
                        })
                    }
                }
            } catch (e) {
                console.error("Failed to fetch leads", e)
            }
            setIsLoaded(true)
        }
        fetchLeads()
    }, [])

    useEffect(() => {
        if (isLoaded) {
            fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(leads)
            }).catch(err => console.error("Failed to save leads", err))
        }
    }, [leads, isLoaded]);

    const addLead = (leadData) => {
        const newLead = {
            ...leadData,
            id: generateUUID(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            history: [
                {
                    id: generateUUID(),
                    field: 'meta',
                    oldValue: null,
                    newValue: 'Created',
                    timestamp: new Date().toISOString()
                }
            ],
        };
        setLeads((prev) => [...prev, newLead])
    };

    const updateLead = (id, updates) => {
        setLeads((prev) =>
            prev.map((lead) => {
                if (lead.id !== id) return lead;

                const newHistory = [...lead.history]
                const timestamp = new Date().toISOString()

                Object.keys(updates).forEach((key) => {
                    const k = key
                    if (k === "history" || k === "updatedAt" || k === "createdAt") return

                    const oldVal = String(lead[k] || "")
                    const newVal = String(updates[k] || "")

                    if (oldVal !== newVal) {
                        newHistory.unshift({
                            id: generateUUID(),
                            field: k,
                            oldValue: oldVal,
                            newValue: newVal,
                            timestamp,
                        });
                    }
                });

                return {
                    ...lead,
                    ...updates,
                    history: newHistory,
                    updatedAt: timestamp,
                }
            })
        )
    }

    const deleteLead = (id) => {
        setLeads((prev) => prev.filter((l) => l.id !== id))
    }

    const moveLead = (id, newStatus) => {
        updateLead(id, { status: newStatus });
    }

    return (
        <contextCRM.Provider value={{ leads, addLead, updateLead, deleteLead, moveLead }}>
            {children}
        </contextCRM.Provider>
    )
}

export const useCRM = () => {
    const context = useContext(contextCRM)
    if (!context) {
        throw new Error('useCRM must be used within a CRMProvider')
    }
    return context
}

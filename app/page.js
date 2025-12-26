'use client'

import { useState, useMemo } from 'react'
import Toolbar from '@/components/Toolbar/route.jsx'
import Board from '@/components/Board/route.jsx'
import LeadDetailModal from '@/components/LeadDetail/route.jsx'
import { useCRM } from '@/library/contextCRM.js'
import styles from './page.module.css'

export default function Home() {
  const { leads, moveLead, addLead, updateLead } = useCRM();

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [tagFilter, setTagFilter] = useState('All')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState(null)
  const [isNewLead, setIsNewLead] = useState(false)

  const availableTags = useMemo(() => {
    const tags = new Set()
    leads.forEach(lead => lead.tags.forEach(tag => tags.add(tag)))
    return Array.from(tags).sort()
  }, [leads])

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch =
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lead.email && lead.email.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter
      const matchesTag = tagFilter === 'All' || lead.tags.includes(tagFilter)

      return matchesSearch && matchesStatus && matchesTag
    })
  }, [leads, searchTerm, statusFilter, tagFilter])

  const handleLeadClick = (lead) => {
    setSelectedLead(lead)
    setIsNewLead(false)
    setIsModalOpen(true)
  }

  const handleAddClick = () => {
    setSelectedLead(null)
    setIsNewLead(true)
    setIsModalOpen(true)
  }

  const handleSave = (id, data) => {
    if (isNewLead) {
      addLead(data)
    } else if (id) {
      updateLead(id, data)
    }
    setIsModalOpen(false)
  }

  return (
      <main className={styles.main} >
        <header className={styles.header}>
          <h1>Leads Board</h1>
        </header>
        
        <Toolbar 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          tagFilter={tagFilter}
          onTagFilterChange={setTagFilter}
          availableTags={availableTags}
          onAddClick={handleAddClick}
        />

        <div className={styles.boardContainer}>
          <Board 
            leads={filteredLeads}
            onLeadMove={moveLead}
            onLeadClick={handleLeadClick}
          />
        </div>

        <LeadDetailModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          lead={selectedLead}
          isNewLead={isNewLead}
          onSave={handleSave}
        />

      </main>
  );
}

import React, { useState } from 'react'
import styles from './Board.module.css'
import { createPortal } from 'react-dom'
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Column } from '../Column/route.jsx';
import { LeadCard } from '../LeadCard/route.jsx';

const COLUMNS = ['New', 'Contacted', 'Qualified', 'Won', 'Lost']

const Board = ({ leads, onLeadMove, onLeadClick }) => {
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragOver = (event) => {
    //TODO : Na pozdejšie spracovanie
  }

  const handleDragEnd = (event) => {
    const { active, over } = event  
    if(!over){
      setActiveId(null)
      return
    }

    const activeLeadId = active.id
    const overId = over.id
    if(COLUMNS.includes(overId)){
      onLeadMove(activeLeadId, overId)
    } else {
      const overLead = leads.find(lead => lead.id === overId)
      if(overLead){
        onLeadMove(activeLeadId, overLead.status)
      }
    }
    setActiveId(null)
  }

  const getLeadsByStatus = (status) => {
    return leads
      .filter(lead => lead.status === status)
      .sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime())
  }

  const activeLead = activeId ? leads.find(l => l.id === activeId) : null;

  return (
    <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
        >
            <div className={styles.board}>
                {COLUMNS.map((status) => (
                    <Column
                        key={status}
                        status={status}
                        leads={getLeadsByStatus(status)}
                        onLeadClick={onLeadClick}
                    />
                ))}
            </div>

            {typeof window !== 'undefined' && createPortal(
                <DragOverlay>
                    {activeLead ? (
                        <div className={styles.dragOverlay}>
                            <LeadCard lead={activeLead} onClick={() => { }} />
                        </div>
                    ) : null}
                </DragOverlay>,
                document.body
            )}
        </DndContext>
  )
}

export default Board
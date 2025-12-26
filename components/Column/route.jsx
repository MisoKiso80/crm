import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { LeadCard } from '../LeadCard/route.jsx';
import styles from './Column.module.css';

export const Column = ({ status, leads, onLeadClick }) => {
    const { setNodeRef } = useDroppable({
        id: status,
    });

    return (
        <div className={styles.column}>
            <div className={styles.header}>
                <h3>{status}</h3>
                <span className={styles.count}>{leads.length}</span>
            </div>

            <div ref={setNodeRef} className={styles.droppableArea}>
                <SortableContext
                    items={leads.map(l => l.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {leads.map((lead) => (
                        <LeadCard
                            key={lead.id}
                            lead={lead}
                            onClick={() => onLeadClick(lead)}
                        />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
};

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Building2, DollarSign } from 'lucide-react';
import styles from './LeadCard.module.css';

export const LeadCard = ({ lead, onClick }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: lead.id, data: { ...lead } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={styles.card}
            onClick={onClick}
        >
            <div className={styles.header}>
                <span className={styles.name}>{lead.name}</span>
                <button className={styles.dragHandle} {...attributes} {...listeners}>
                    <GripVertical size={16} />
                </button>
            </div>

            <div className={styles.row}>
                <Building2 size={14} className={styles.icon} />
                <span className={styles.company}>{lead.company}</span>
            </div>

            <div className={styles.row}>
                <DollarSign size={14} className={styles.icon} />
                <span className={styles.value}>${lead.value.toLocaleString()}</span>
            </div>

            {lead.tags.length > 0 && (
                <div className={styles.tags}>
                    {lead.tags.slice(0, 3).map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
            )}

            <div className={styles.footer}>
                <span className={styles.date}>
                    Updated {new Date(lead.updatedAt).toLocaleDateString()}
                </span>
            </div>
        </div>
    );
};

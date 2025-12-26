import React from 'react'
import styles from './toolbar.module.css'
import { Search, Plus } from 'lucide-react'
import { allStatuses } from '../../library/types'


const Toolbar = ({
    searchTerm,
    onSearchChange,
    tagFilter,
    onTagFilterChange,
    availableTags,
    onAddClick,
    statusFilter,
    onStatusFilterChange
}) => {
  return (
    <div className={styles.toolbar}>
        <div className={styles.controls}>
            <div className={styles.inputWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input
                    className={styles.searchInput}
                    placeholder="Search leads..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>
            <select className={styles.filterSelect} value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value)} >
                <option value="All">All Statuses</option>
                {allStatuses.map(item => (
                    <option key={item} value={item}>{item}</option>
                ))}
            </select>
            <select className={styles.filterSelect} value={tagFilter} onChange={(e) => onTagFilterChange(e.target.value)} >
                <option value="All">All tags</option>
                {availableTags.map(tag => (
                    <option key={tag} value={tag}>{tag}</option>
                ))}
            </select>            
        </div>   
        <button className={styles.addButton} onClick={onAddClick}>
            <Plus size={18} />
            Add Lead
        </button>     
    </div>
  )
}

export default Toolbar
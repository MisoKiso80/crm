import React, { useState, useEffect } from "react";
import styles from "./LeadModal.module.css";
import { X } from "lucide-react";
import { allStatuses } from "@/library/types";

const LeadDetailModal = ({ lead, isOpen, onClose, onSave, isNew }) => {
  const [activeTab, setActiveTab] = useState("Details");
  
  const initialNewLeadState = {
    name: "",
    company: "",
    email: "",
    value: 0,
    status: "New",
    tags: "", 
    notes: "",
  };

  const [formData, setFormData] = useState(() => 
    lead ? {
        name: lead.name,
        company: lead.company,
        email: lead.email || "",
        value: lead.value,
        status: lead.status,
        tags: lead.tags.join(", "),
        notes: lead.notes || "",
    } : initialNewLeadState
  );

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (formData.value <= 0) newErrors.value = "Value must be positive or zero";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitData = {
      name: formData.name,
      company: formData.company,
      email: formData.email,
      value: Number(formData.value),
      status: formData.status,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      notes: formData.notes,
    };

    onSave(lead?.id, submitData);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>{isNew ? "New Lead" : lead?.name}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {!isNew && (
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${
                activeTab === "details" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("details")}
            >
              Details
            </button>
            <button
              className={`${styles.tab} ${
                activeTab === "history" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("history")}
            >
              History
            </button>
          </div>
        )}

        <div className={styles.content}>
          {activeTab === "details" ? (
            <form id="lead-form" onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Name *</label>
                <input
                  className={styles.input}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                {errors.name && (
                  <div className={styles.error}>{errors.name}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Company *</label>
                <input
                  className={styles.input}
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                />
                {errors.company && (
                  <div className={styles.error}>{errors.company}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input
                  className={styles.input}
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
                {errors.email && (
                  <div className={styles.error}>{errors.email}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Value ($)</label>
                <input
                  className={styles.input}
                  type="number"
                  min="0"
                  value={formData.value}
                  onChange={(e) =>
                    setFormData({ ...formData, value: Number(e.target.value) })
                  }
                />
                {errors.value && (
                  <div className={styles.error}>{errors.value}</div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Status</label>
                <select
                  className={styles.select}
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  {allStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Tags (comma separated)</label>
                <input
                  className={styles.input}
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  placeholder="e.g. VIP, Urgent"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Notes</label>
                <textarea
                  className={styles.textarea}
                  rows={3}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>
            </form>
          ) : (
            <ul className={styles.historyList}>
              {lead?.history.map((entry) => (
                <li key={entry.id} className={styles.historyItem}>
                  <div className={styles.historyMeta}>
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                  <div className={styles.historyContent}>
                    <strong>{entry.field}</strong>{" "}
                    {`changed from "${entry.oldValue || "empty"}" to "${
                      entry.newValue
                    }"`}
                  </div>
                </li>
              ))}
              {lead?.history.length === 0 && (
                <p className={styles.historyMeta}>No history yet.</p>
              )}
            </ul>
          )}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={`${styles.btn} ${styles.cancelBtn}`}
            onClick={onClose}
          >
            Cancel
          </button>
          {activeTab === "details" && (
            <button
              type="submit"
              form="lead-form"
              className={`${styles.btn} ${styles.saveBtn}`}
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadDetailModal;

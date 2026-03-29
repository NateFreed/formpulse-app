'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import type { FormField, FieldType } from '@/lib/types';

function generateId() { return Math.random().toString(36).slice(2, 10); }

const FIELD_TYPES: { type: FieldType; label: string; icon: string }[] = [
  { type: 'text', label: 'Short Text', icon: 'Aa' },
  { type: 'textarea', label: 'Long Text', icon: '\u00B6' },
  { type: 'email', label: 'Email', icon: '@' },
  { type: 'number', label: 'Number', icon: '#' },
  { type: 'select', label: 'Dropdown', icon: '\u25BC' },
  { type: 'radio', label: 'Radio', icon: '\u25CB' },
  { type: 'checkbox', label: 'Checkboxes', icon: '\u2611' },
  { type: 'date', label: 'Date', icon: '\uD83D\uDCC5' },
  { type: 'rating', label: 'Rating', icon: '\u2B50' },
];

export default function EditorPage() {
  const [title, setTitle] = useState('Untitled Form');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState<FormField[]>([
    { id: generateId(), type: 'text', label: 'Name', placeholder: 'Your name', required: true },
    { id: generateId(), type: 'email', label: 'Email', placeholder: 'you@example.com', required: true },
    { id: generateId(), type: 'textarea', label: 'Message', placeholder: 'How can we help?', required: false },
  ]);

  function addField(type: FieldType) {
    const field: FormField = {
      id: generateId(),
      type,
      label: FIELD_TYPES.find(f => f.type === type)?.label || 'Field',
      placeholder: '',
      required: false,
      options: ['select', 'radio', 'checkbox'].includes(type) ? ['Option 1', 'Option 2'] : undefined,
    };
    setFields([...fields, field]);
  }

  function updateField(id: string, updates: Partial<FormField>) {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  }

  function removeField(id: string) {
    setFields(fields.filter(f => f.id !== id));
  }

  function handleSave() { alert('Form saved! (Demo mode)'); }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
        <div className="flex items-center justify-between">
          <input type="text" value={title} onChange={e => setTitle(e.target.value)}
            className="text-2xl font-bold text-foreground bg-transparent border-none focus:outline-none" />
          <button onClick={handleSave} className="px-4 py-2 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-white shadow-sm shadow-accent/10 transition-all">
            Save Form
          </button>
        </div>

        <input type="text" value={description} onChange={e => setDescription(e.target.value)} placeholder="Form description (optional)"
          className="w-full text-sm text-muted bg-transparent border-none focus:outline-none placeholder:text-muted/40" />

        {/* Fields */}
        <div className="space-y-3">
          {fields.map((field, idx) => (
            <div key={field.id} className="glow-card p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted w-5">{idx + 1}</span>
                <input type="text" value={field.label} onChange={e => updateField(field.id, { label: e.target.value })}
                  className="flex-1 text-sm font-semibold text-foreground bg-transparent border-none focus:outline-none" />
                <select value={field.type} onChange={e => updateField(field.id, { type: e.target.value as FieldType })}
                  className="text-xs bg-surface-hover border border-border rounded-lg px-2 py-1 text-muted focus:outline-none focus:border-accent">
                  {FIELD_TYPES.map(ft => <option key={ft.type} value={ft.type}>{ft.label}</option>)}
                </select>
                <label className="flex items-center gap-1 text-xs text-muted">
                  <input type="checkbox" checked={field.required} onChange={e => updateField(field.id, { required: e.target.checked })}
                    className="accent-accent" />
                  Required
                </label>
                <button onClick={() => removeField(field.id)} className="text-muted hover:text-danger text-sm transition-colors">&times;</button>
              </div>
              {field.type !== 'rating' && (
                <input type="text" value={field.placeholder || ''} onChange={e => updateField(field.id, { placeholder: e.target.value })}
                  placeholder="Placeholder text" className="w-full px-3 py-2 bg-surface-hover border border-border rounded-xl text-sm text-muted placeholder:text-muted/40 focus:outline-none focus:border-accent" />
              )}
              {field.options && (
                <div className="space-y-1">
                  {field.options.map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-xs text-muted">{field.type === 'radio' ? '\u25CB' : '\u2610'}</span>
                      <input type="text" value={opt} onChange={e => {
                        const newOpts = [...(field.options || [])];
                        newOpts[i] = e.target.value;
                        updateField(field.id, { options: newOpts });
                      }} className="flex-1 px-2 py-1 bg-surface-hover border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-accent" />
                    </div>
                  ))}
                  <button onClick={() => updateField(field.id, { options: [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`] })}
                    className="text-xs text-accent hover:text-accent-light font-medium">+ Add option</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add field */}
        <div className="glow-card p-4">
          <p className="text-xs text-muted uppercase tracking-wider mb-3">Add Field</p>
          <div className="flex flex-wrap gap-2">
            {FIELD_TYPES.map(ft => (
              <button key={ft.type} onClick={() => addField(ft.type)}
                className="px-3 py-1.5 bg-surface-hover border border-border rounded-lg text-xs text-muted hover:text-foreground hover:border-accent/30 transition-all">
                {ft.icon} {ft.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

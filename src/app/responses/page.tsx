'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';

const MOCK_RESPONSES = [
  { id: '1', form: 'Contact Form', data: { Name: 'Sarah Johnson', Email: 'sarah@example.com', Message: 'Interested in your services' }, submitted_at: '2026-03-29T14:30:00Z' },
  { id: '2', form: 'Contact Form', data: { Name: 'Mike Chen', Email: 'mike@techstart.io', Message: 'Can we schedule a demo?' }, submitted_at: '2026-03-29T11:15:00Z' },
  { id: '3', form: 'Customer Feedback Survey', data: { Name: 'Lisa Park', Email: 'lisa@greenevents.com', Rating: '5/5', Feedback: 'Excellent product!' }, submitted_at: '2026-03-28T16:45:00Z' },
  { id: '4', form: 'Customer Feedback Survey', data: { Name: 'David Brown', Email: 'david@example.com', Rating: '4/5', Feedback: 'Great but could use more integrations' }, submitted_at: '2026-03-28T10:00:00Z' },
];

export default function ResponsesPage() {
  const [selectedForm, setSelectedForm] = useState('all');
  const forms = [...new Set(MOCK_RESPONSES.map(r => r.form))];
  const filtered = selectedForm === 'all' ? MOCK_RESPONSES : MOCK_RESPONSES.filter(r => r.form === selectedForm);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Responses</h1>
          <select value={selectedForm} onChange={e => setSelectedForm(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-accent">
            <option value="all">All Forms</option>
            {forms.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div className="space-y-3">
          {filtered.map(response => (
            <div key={response.id} className="glow-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-accent font-medium">{response.form}</span>
                <span className="text-xs text-muted">{new Date(response.submitted_at).toLocaleString()}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(response.data).map(([key, value]) => (
                  <div key={key}>
                    <div className="text-[10px] text-muted uppercase tracking-wider">{key}</div>
                    <div className="text-sm text-foreground">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted">No responses yet.</p>
          </div>
        )}
      </div>
    </>
  );
}

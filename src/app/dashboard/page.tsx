'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AppTutorial from '@/components/AppTutorial';
import PulseSuiteCrossSell from '@/components/PulseSuiteCrossSell';
import { getUser } from '@/lib/auth';
import { STATUS_STYLES } from '@/lib/types';
import type { Form } from '@/lib/types';

const MOCK_FORMS: Form[] = [
  { id: '1', title: 'Contact Form', description: 'Simple contact form for our website', fields: [], status: 'live', response_count: 47, created_at: '2026-03-15T10:00:00Z' },
  { id: '2', title: 'Customer Feedback Survey', description: 'Post-purchase satisfaction survey', fields: [], status: 'live', response_count: 128, created_at: '2026-03-18T14:00:00Z' },
  { id: '3', title: 'Event Registration', description: 'Sign up for our Q2 webinar', fields: [], status: 'draft', response_count: 0, created_at: '2026-03-27T09:00:00Z' },
  { id: '4', title: 'Job Application', description: 'Frontend developer application', fields: [], status: 'closed', response_count: 23, created_at: '2026-03-10T08:00:00Z' },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() { try { await getUser(); } catch {} finally { setLoading(false); } }
    init();
  }, []);

  if (loading) return <div className="flex items-center justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" /></div>;

  const totalResponses = MOCK_FORMS.reduce((s, f) => s + f.response_count, 0);
  const liveForms = MOCK_FORMS.filter(f => f.status === 'live').length;

  return (
    <>
      <Navbar />
      <AppTutorial />
      <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Forms</h1>
          <Link href="/editor" className="px-4 py-2 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-white shadow-sm shadow-accent/10 transition-all">+ New Form</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{MOCK_FORMS.length}</div>
            <div className="text-xs text-muted">Total Forms</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-success">{liveForms}</div>
            <div className="text-xs text-muted">Live</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-accent">{totalResponses}</div>
            <div className="text-xs text-muted">Responses</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-foreground">68%</div>
            <div className="text-xs text-muted">Completion Rate</div>
          </div>
        </div>

        <div className="space-y-2">
          {MOCK_FORMS.map(form => {
            const style = STATUS_STYLES[form.status];
            return (
              <Link key={form.id} href={`/editor?id=${form.id}`} className="glow-card p-4 flex items-center gap-4 block">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-sm font-semibold text-foreground truncate">{form.title}</h3>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>{style.label}</span>
                  </div>
                  <p className="text-xs text-muted">{form.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-foreground">{form.response_count}</div>
                  <div className="text-[10px] text-muted">responses</div>
                </div>
              </Link>
            );
          })}
        </div>

        <Link href="/upgrade" className="glow-card p-4 flex items-center gap-4 !border-accent/30 block">
          <div className="w-8 h-8 bg-accent-glow rounded-lg flex items-center justify-center flex-shrink-0"><span className="text-accent text-lg">&#9733;</span></div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground">Upgrade to Pro</h3>
            <p className="text-xs text-muted">Unlimited forms, conditional logic, file uploads — $10/mo</p>
          </div>
          <span className="text-accent text-sm font-medium">Upgrade &rarr;</span>
        </Link>

        <PulseSuiteCrossSell />
      </div>
    </>
  );
}

'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState('');
  const [notifyEmail, setNotifyEmail] = useState('');

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <div className="glow-card p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Account</h2>
          <input type="text" placeholder="Business name" value={businessName} onChange={e => setBusinessName(e.target.value)}
            className="w-full px-4 py-3 bg-surface-hover border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
          <input type="email" placeholder="Notification email" value={notifyEmail} onChange={e => setNotifyEmail(e.target.value)}
            className="w-full px-4 py-3 bg-surface-hover border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
        </div>
        <button onClick={() => alert('Saved!')} className="w-full py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5">
          Save Settings
        </button>
      </div>
    </>
  );
}

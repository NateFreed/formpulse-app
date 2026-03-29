'use client';
import Tutorial, { TutorialStep } from './Tutorial';

const steps: TutorialStep[] = [
  { title: 'Build Forms Visually', description: 'Add fields, set labels, mark required fields — all from a visual editor. No code needed. Choose from text, email, dropdowns, ratings, and more.' },
  { title: 'Collect & Manage Responses', description: 'Every submission is captured and organized. Filter by form, export to CSV, and get instant email notifications when someone submits.' },
  { title: 'Upgrade for More Power', description: 'Pro unlocks conditional logic (show/hide fields based on answers), file uploads, custom branding, and up to 10,000 responses/month.' },
];

export default function AppTutorial() {
  return <Tutorial appName="FormPulse" steps={steps} accentColor="bg-accent" />;
}

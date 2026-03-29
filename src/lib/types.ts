export type FieldType = 'text' | 'email' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'number' | 'date' | 'rating';

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // for select, radio, checkbox
}

export interface Form {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
  status: 'draft' | 'live' | 'closed';
  response_count: number;
  created_at: string;
}

export interface FormResponse {
  id: string;
  form_id: string;
  data: Record<string, string | string[]>;
  submitted_at: string;
}

export const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  draft: { bg: 'bg-muted/15', text: 'text-muted', label: 'Draft' },
  live: { bg: 'bg-success/15', text: 'text-success', label: 'Live' },
  closed: { bg: 'bg-danger/15', text: 'text-danger', label: 'Closed' },
};

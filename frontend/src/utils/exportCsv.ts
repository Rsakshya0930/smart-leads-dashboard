import { Lead } from '../types';
import { formatDate } from './formatters';

export const exportToCsv = (leads: Lead[], filename = 'leads_export.csv') => {
  if (!leads || !leads.length) return;

  const headers = ['Name', 'Email', 'Status', 'Source', 'Created At'];
  
  const csvContent = [
    headers.join(','),
    ...leads.map(lead => [
      `"${lead.name}"`,
      `"${lead.email}"`,
      `"${lead.status}"`,
      `"${lead.source}"`,
      `"${formatDate(lead.createdAt)}"`
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
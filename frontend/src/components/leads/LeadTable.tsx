import React from 'react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { Lead } from '../../types';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  isAdmin: boolean;
}

export const LeadTable: React.FC<LeadTableProps> = ({ leads, onEdit, onDelete, isAdmin }) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Contacted': return 'bg-yellow-100 text-yellow-800';
      case 'Qualified': return 'bg-green-100 text-green-800';
      case 'Lost': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (leads.length === 0) {
    return <div className="bg-white p-8 text-center text-gray-500 rounded shadow-sm">No leads found matching your criteria.</div>;
  }

  return (
    <div className="bg-white rounded shadow-sm overflow-x-auto">
      <table className="min-w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm uppercase tracking-wider">
            <th className="p-4">Name & Email</th>
            <th className="p-4">Status</th>
            <th className="p-4">Source</th>
            <th className="p-4">Created</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-sm">
          {leads.map((lead) => (
            <tr key={lead._id} className="hover:bg-gray-50 transition-colors">
              <td className="p-4">
                <p className="font-bold text-gray-800">{lead.name}</p>
                <p className="text-gray-500">{lead.email}</p>
              </td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </td>
              <td className="p-4 text-gray-600">{lead.source}</td>
              <td className="p-4 text-gray-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
              <td className="p-4 text-right flex justify-end gap-2">
                <button onClick={() => onEdit(lead)} className="text-blue-500 hover:bg-blue-100 p-2 rounded transition-colors">
                  <FiEdit />
                </button>
                {isAdmin && (
                  <button onClick={() => onDelete(lead._id)} className="text-red-500 hover:bg-red-100 p-2 rounded transition-colors">
                    <FiTrash2 />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
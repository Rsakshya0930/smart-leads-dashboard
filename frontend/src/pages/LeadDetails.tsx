import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/common/Button';
import { Spinner } from '../components/common/Spinner';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { useLeads } from '../hooks/useLeads';
import { Lead } from '../types';
import { formatDate } from '../utils/formatters';

const LeadDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getLeadById, loading, error } = useLeads();
  const [lead, setLead] = useState<Lead | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (id) {
        const data = await getLeadById(id);
        setLead(data);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="flex h-full items-center justify-center"><Spinner /></div>
      </Layout>
    );
  }

  if (error || !lead) {
    return (
      <Layout>
        <ErrorAlert message={error || 'Lead not found'} />
        <Button onClick={() => navigate('/dashboard')} variant="secondary">Back to Dashboard</Button>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Contacted': return 'bg-yellow-100 text-yellow-800';
      case 'Qualified': return 'bg-green-100 text-green-800';
      case 'Lost': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8 mt-6">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-900">Lead Details</h1>
          <Button onClick={() => navigate('/dashboard')} variant="secondary">
            &larr; Back
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Contact Information</h3>
            <p className="text-xl font-bold text-gray-800">{lead.name}</p>
            <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline">{lead.email}</a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Lead Status</h3>
            <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${getStatusColor(lead.status)}`}>
              {lead.status}
            </span>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Acquisition Source</h3>
            <p className="text-gray-800 font-medium">{lead.source}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Timeline</h3>
            <p className="text-gray-800"><span className="font-medium text-gray-600">Created:</span> {formatDate(lead.createdAt)}</p>
            <p className="text-gray-800"><span className="font-medium text-gray-600">Last Updated:</span> {formatDate(lead.updatedAt)}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LeadDetails;
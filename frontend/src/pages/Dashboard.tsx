import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from '../components/layout/Layout';
import { LeadFilters } from '../components/leads/LeadFilters';
import { LeadTable } from '../components/leads/LeadTable';
import { Pagination } from '../components/leads/Pagination';
import { LeadForm } from '../components/leads/LeadForm';
import { Button } from '../components/common/Button';
import { Spinner } from '../components/common/Spinner';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { useAuth } from '../hooks/useAuth';
import { useDebounce } from '../hooks/useDebounce';
import api from '../api/axios';
import { Lead, PaginatedResponse } from '../types';
import { exportToCsv } from '../utils/exportCsv';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'Admin';

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Filter & Pagination State
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState('Latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<PaginatedResponse<Lead>>('/leads', {
        params: { search: debouncedSearch, status, source, sort, page }
      });
      setLeads(data.data);
      setTotalPages(data.pagination.pages);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status, source, sort, page]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleCreateOrUpdate = async (leadData: Partial<Lead>) => {
    try {
      if (editingLead) {
        await api.put(`/leads/${editingLead._id}`, leadData);
      } else {
        await api.post('/leads', leadData);
      }
      setIsFormOpen(false);
      setEditingLead(null);
      fetchLeads();
    } catch (err: any) {
      alert(err.response?.data?.message || 'An error occurred');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${id}`);
        fetchLeads();
      } catch (err: any) {
        alert(err.response?.data?.message || 'Failed to delete lead');
      }
    }
  };

  const handleExport = () => {
    exportToCsv(leads, `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Leads Management</h1>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
          <Button variant="primary" onClick={() => { setEditingLead(null); setIsFormOpen(true); }}>
            + New Lead
          </Button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <LeadFilters 
        search={search} setSearch={setSearch}
        status={status} setStatus={setStatus}
        source={source} setSource={setSource}
        sort={sort} setSort={setSort}
      />

      {loading ? (
        <Spinner />
      ) : (
        <>
          <LeadTable 
            leads={leads} 
            onEdit={(lead) => { setEditingLead(lead); setIsFormOpen(true); }}
            onDelete={handleDelete}
            isAdmin={isAdmin}
          />
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {isFormOpen && (
        <LeadForm 
          initialData={editingLead}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => { setIsFormOpen(false); setEditingLead(null); }}
        />
      )}
    </Layout>
  );
};

export default Dashboard;
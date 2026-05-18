import { useState, useCallback } from 'react';
import api from '../api/axios';
import { Lead, PaginatedResponse } from '../types';

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Fetch Leads with dynamic parameters
  const fetchLeads = useCallback(async (params: { search?: string; status?: string; source?: string; sort?: string; page?: number }) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<PaginatedResponse<Lead>>('/leads', { params });
      setLeads(data.data);
      setTotalPages(data.pagination.pages);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch a single lead by ID
  const getLeadById = async (id: string): Promise<Lead | null> => {
    try {
      const { data } = await api.get<{ success: boolean; data: Lead }>(`/leads/${id}`);
      return data.data;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch lead details');
      return null;
    }
  };

  return {
    leads,
    loading,
    error,
    totalPages,
    fetchLeads,
    getLeadById,
  };
};
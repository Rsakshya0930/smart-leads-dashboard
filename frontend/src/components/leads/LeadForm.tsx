import React, { useState, useEffect } from 'react';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';
import { Lead } from '../../types';

interface LeadFormProps {
  initialData?: Lead | null;
  onSubmit: (data: Partial<Lead>) => Promise<void>;
  onCancel: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({ initialData, onSubmit, onCancel }) => {
  // Force the state to conform directly to our Lead definitions
const [formData, setFormData] = useState<{
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Instagram' | 'Referral';
}>({
  name: '',
  email: '',
  status: 'New',
  source: 'Website'
});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
  if (initialData) {
    setFormData({
      name: initialData.name,
      email: initialData.email,
      status: initialData.status,
      source: initialData.source
    });
  }
}, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await onSubmit(formData);
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <h2 className="text-2xl font-bold mb-4">{initialData ? 'Edit Lead' : 'Create New Lead'}</h2>
        
        <form onSubmit={handleSubmit}>
          <Input 
            label="Full Name" 
            required 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <Input 
            label="Email Address" 
            type="email" 
            required 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <Select 
            label="Status" 
            required 
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value as 'New' | 'Contacted' | 'Qualified' | 'Lost'})}
            options={[
              { value: 'New', label: 'New' },
              { value: 'Contacted', label: 'Contacted' },
              { value: 'Qualified', label: 'Qualified' },
              { value: 'Lost', label: 'Lost' },
            ]}
          />
          <Select 
            label="Source" 
            required 
            value={formData.source}
            onChange={(e) => setFormData({...formData, source: e.target.value as 'Website' | 'Instagram' | 'Referral'})}
            options={[
              { value: 'Website', label: 'Website' },
              { value: 'Instagram', label: 'Instagram' },
              { value: 'Referral', label: 'Referral' },
            ]}
          />
          
          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isLoading}>
              {initialData ? 'Update' : 'Create'} Lead
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
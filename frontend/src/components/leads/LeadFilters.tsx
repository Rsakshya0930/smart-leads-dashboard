import React from 'react';
import { Input } from '../common/Input';
import { Select } from '../common/Select';

interface LeadFiltersProps {
  search: string;
  setSearch: (val: string) => void;
  status: string;
  setStatus: (val: string) => void;
  source: string;
  setSource: (val: string) => void;
  sort: string;
  setSort: (val: string) => void;
}

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  search, setSearch, status, setStatus, source, setSource, sort, setSort
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded shadow-sm mb-6">
      <Input 
        label="Search (Name/Email)" 
        placeholder="Type to search..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
      />
      <Select 
        label="Status" 
        value={status} 
        onChange={(e) => setStatus(e.target.value)}
        options={[
          { value: 'New', label: 'New' },
          { value: 'Contacted', label: 'Contacted' },
          { value: 'Qualified', label: 'Qualified' },
          { value: 'Lost', label: 'Lost' },
        ]}
      />
      <Select 
        label="Source" 
        value={source} 
        onChange={(e) => setSource(e.target.value)}
        options={[
          { value: 'Website', label: 'Website' },
          { value: 'Instagram', label: 'Instagram' },
          { value: 'Referral', label: 'Referral' },
        ]}
      />
      <Select 
        label="Sort By" 
        value={sort} 
        onChange={(e) => setSort(e.target.value)}
        options={[
          { value: 'Latest', label: 'Latest First' },
          { value: 'Oldest', label: 'Oldest First' },
        ]}
      />
    </div>
  );
};
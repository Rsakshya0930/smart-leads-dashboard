import React from 'react';
import { Layout } from '../components/layout/Layout';
import { FiPieChart, FiBarChart2, FiTrendingUp } from 'react-icons/fi';

const Reports: React.FC = () => {
  return (
    <Layout>
      <div className="fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Analytics & Reports</h1>
          <p className="text-gray-500 mt-2">Comprehensive insights into your sales pipeline.</p>
        </div>

        {/* Feature Flags / Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-lg">
              <FiTrendingUp size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Conversion Rate</h3>
              <p className="text-sm text-gray-500">Coming Q3 2026</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-green-50 text-green-600 rounded-lg">
              <FiPieChart size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Source Distribution</h3>
              <p className="text-sm text-gray-500">Coming Q3 2026</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-purple-50 text-purple-600 rounded-lg">
              <FiBarChart2 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Team Performance</h3>
              <p className="text-sm text-gray-500">Coming Q4 2026</p>
            </div>
          </div>
        </div>

        {/* Main Chart Placeholder */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <FiPieChart size={40} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Advanced Reporting Engine</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            The data visualization suite is currently in development. Future updates will include interactive D3.js charts, historical lead analysis, and predictive AI modeling.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
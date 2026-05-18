import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

const NotFound: React.FC = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4">
    <h1 className="text-6xl font-bold text-blue-600 mb-4">404</h1>
    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Page Not Found</h2>
    <p className="text-gray-600 mb-8">The page you are looking for doesn't exist or has been moved.</p>
    <Link to="/">
      <Button>Go Back Home</Button>
    </Link>
  </div>
);

export default NotFound;
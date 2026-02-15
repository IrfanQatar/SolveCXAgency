
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-900 text-white text-center px-4">
      <h1 className="text-6xl md:text-9xl font-extrabold text-cyan-400">404</h1>
      <h2 className="mt-4 text-2xl md:text-4xl font-bold">Page Not Found</h2>
      <p className="mt-4 text-lg text-gray-300">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <div className="mt-10">
        <Link 
          to="/" 
          className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 md:text-lg"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

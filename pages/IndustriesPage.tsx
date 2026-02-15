
import React from 'react';
import { Link } from 'react-router-dom';

const industries = [
  {
    name: 'SMB Solutions',
    description: 'Affordable, powerful AI and CCaaS solutions designed to help small and medium-sized businesses compete. Automate your customer service, generate leads, and grow your business without a large upfront investment.',
    imageUrl: 'https://picsum.photos/seed/smb/800/600',
    link: '/contact?inquiry=smb'
  },
  {
    name: 'Enterprise CX',
    description: 'Scalable, secure, and robust solutions for large organizations. We handle complex migrations, custom integrations, and provide AI-powered tools to enhance your existing enterprise-grade contact center infrastructure.',
    imageUrl: 'https://picsum.photos/seed/enterprise/800/600',
    link: '/contact?inquiry=enterprise'
  },
];

const PageHeader = () => (
    <div className="bg-gray-800/50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">Industry Solutions</h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 sm:text-xl">
                Tailored strategies and technologies for businesses of all sizes.
            </p>
        </div>
    </div>
);

const IndustriesPage: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <PageHeader />
      <div className="max-w-7xl mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {industries.map((industry) => (
            <div key={industry.name} className="group relative bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <div className="relative w-full h-80 overflow-hidden">
                <img
                  src={industry.imageUrl}
                  alt={industry.name}
                  className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform duration-500"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
              </div>
              <div className="relative p-8">
                <h3 className="text-2xl font-extrabold text-white">{industry.name}</h3>
                <p className="mt-4 text-base text-gray-400">{industry.description}</p>
                <div className="mt-6">
                  <Link
                    to={industry.link}
                    className="inline-block bg-cyan-600 py-2 px-6 border border-transparent rounded-md text-base font-medium text-white hover:bg-cyan-700 transition-colors"
                  >
                    Consult an Expert
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;

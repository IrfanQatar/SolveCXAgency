
import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'cisco-ucce',
    title: 'Cisco UCCE/UCCX Solutions',
    description: 'Enhance your on-premise Cisco contact center with our expert customization, management, and AI integration services. We help you maximize your investment and improve agent efficiency.',
    imageUrl: 'https://picsum.photos/seed/cisco/600/400'
  },
  {
    id: 'cisco-webex',
    title: 'Cisco Webex Contact Center',
    description: 'Leverage the power of the cloud with Cisco\'s flagship CCaaS solution. We provide end-to-end implementation, integration, and managed support for Webex Contact Center.',
    imageUrl: 'https://picsum.photos/seed/webex/600/400'
  },
  {
    id: 'amazon-connect',
    title: 'Amazon Connect',
    description: 'Build a highly scalable and cost-effective contact center with AWS. Our team specializes in Amazon Connect setup, custom Lex bot development, and CRM integrations.',
    imageUrl: 'https://picsum.photos/seed/aws/600/400'
  },
  {
    id: 'genesys-cloud',
    title: 'Genesys Cloud CX',
    description: 'Deliver empathetic, personalized experiences with Genesys Cloud. We help you deploy, customize, and optimize this all-in-one CCaaS platform for superior customer engagement.',
    imageUrl: 'https://picsum.photos/seed/genesys/600/400'
  },
  {
    id: 'cloud-migration',
    title: 'Cloud Migration (On-Premise → Cloud)',
    description: 'Our proven methodology ensures a smooth and secure migration from legacy on-premise systems to modern cloud platforms, preserving business logic and minimizing disruption.',
    imageUrl: 'https://picsum.photos/seed/cloud/600/400'
  },
];

const PageHeader = () => (
    <div className="bg-gray-800/50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">Our Services</h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 sm:text-xl">
                Expert-led solutions to modernize your customer experience infrastructure.
            </p>
        </div>
    </div>
);

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <PageHeader />
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2">
                  <img src={service.imageUrl} alt={service.title} className="rounded-lg shadow-2xl w-full h-auto object-cover" />
                </div>
                <div className="md:w-1/2">
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{service.title}</h2>
                  <p className="mt-4 text-lg text-gray-400">{service.description}</p>
                  <div className="mt-6">
                    <Link to="/contact" className="text-base font-medium text-cyan-400 hover:text-cyan-300">
                      Learn more &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

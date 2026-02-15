
import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 'voice-agents',
    title: 'AI Voice Agents',
    description: 'Deploy intelligent, human-like voice agents that can handle inbound and outbound calls 24/7. Our voice agents understand complex queries, automate tasks, and can escalate to human agents seamlessly.',
    features: ['24/7 Availability', 'Multilingual Support', 'Natural Language Understanding', 'CRM Integration'],
    imageUrl: 'https://picsum.photos/seed/voice/600/400'
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Chatbots',
    description: 'Engage with billions of users on the world\'s most popular messaging app. Our WhatsApp bots provide instant support, send notifications, and automate sales processes directly within the chat interface.',
    features: ['Rich Media Support', 'Automated Workflows', 'Proactive Notifications', 'E-commerce Integration'],
    imageUrl: 'https://picsum.photos/seed/whatsapp/600/400'
  },
  {
    id: 'social',
    title: 'Social Media Chatbots',
    description: 'Turn your social media presence into an automated customer service and sales engine. We build custom bots for Facebook, Instagram, and Google Business Messages to handle inquiries, generate leads, and manage reviews.',
    features: ['Lead Generation Forms', 'FAQ Automation', 'Reputation Management', 'Platform-specific Features'],
    imageUrl: 'https://picsum.photos/seed/social/600/400'
  },
];

const PageHeader = () => (
    <div className="bg-gray-800/50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">AI Products</h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 sm:text-xl">
                Automate conversations and scale your business with our suite of AI agents.
            </p>
        </div>
    </div>
);

const AiProductsPage: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <PageHeader />
      <div className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {products.map((product) => (
              <div key={product.id} id={product.id} className="bg-gray-800/50 rounded-lg shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
                <div className="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
                  <div className="lg:self-center">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                      <span className="block">{product.title}</span>
                    </h2>
                    <p className="mt-4 text-lg leading-6 text-gray-300">{product.description}</p>
                    <ul className="mt-6 space-y-2">
                        {product.features.map(feature => (
                            <li key={feature} className="flex items-start">
                                <span className="flex-shrink-0 h-6 flex items-center justify-center">
                                    <svg className="h-5 w-5 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span className="ml-3 text-gray-300">{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className="mt-8 bg-white border border-transparent rounded-md shadow px-6 py-3 inline-flex items-center text-base font-medium text-gray-900 hover:bg-gray-200">
                      Request a Demo
                    </Link>
                  </div>
                </div>
                <div className="-mt-6 aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1">
                  <img className="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20" src={product.imageUrl} alt={product.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiProductsPage;

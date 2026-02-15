
import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  { id: 1, title: 'The Future of CX: Integrating AI into Your Contact Center', excerpt: 'Discover how Agentic AI is revolutionizing customer interactions and what it means for legacy systems.', category: 'AI Trends', date: 'Oct 10, 2023' },
  { id: 2, title: '5 Reasons to Migrate from Cisco UCCE to the Cloud', excerpt: 'Explore the key benefits of moving your on-premise contact center to a scalable and flexible cloud solution like Webex or Amazon Connect.', category: 'Cloud Migration', date: 'Sep 28, 2023' },
  { id: 3, title: 'Unlocking the Power of Arabic Dialects in Conversational AI', excerpt: 'A deep dive into the challenges and opportunities of building AI that truly understands the nuances of regional Arabic dialects.', category: 'NLP', date: 'Sep 15, 2023' },
];

const caseStudies = [
  { id: 1, client: 'Global Retail Brand', title: 'Reducing Wait Times by 60% with an AI Voice Agent', imageUrl: 'https://picsum.photos/seed/retail/500/300' },
  { id: 2, client: 'Major Airline', title: 'Streamlining Bookings via a Multilingual WhatsApp Bot', imageUrl: 'https://picsum.photos/seed/airline/500/300' },
  { id: 3, client: 'Financial Services Firm', title: 'Seamless Migration of 1000+ Agents to Genesys Cloud', imageUrl: 'https://picsum.photos/seed/finance/500/300' },
];

const PageHeader = () => (
    <div className="bg-gray-800/50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">Resources</h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 sm:text-xl">
                Insights, success stories, and expert analysis from the forefront of CX innovation.
            </p>
        </div>
    </div>
);

const ResourcesPage: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <PageHeader />

      {/* Case Studies Section */}
      <section id="case-studies" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white text-center">Case Studies</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <div key={study.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-gray-800">
                <div className="flex-shrink-0">
                  <img className="h-48 w-full object-cover" src={study.imageUrl} alt={study.client} />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-cyan-400">{study.client}</p>
                    <a href="#" className="block mt-2">
                      <p className="text-xl font-semibold text-white hover:text-gray-200">{study.title}</p>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 sm:py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white text-center">From the Blog</h2>
          <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
            {blogPosts.map((post) => (
              <div key={post.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-gray-800">
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-cyan-400">{post.category}</p>
                    <a href="#" className="block mt-2">
                      <p className="text-xl font-semibold text-white hover:text-gray-200">{post.title}</p>
                      <p className="mt-3 text-base text-gray-400">{post.excerpt}</p>
                    </a>
                  </div>
                  <div className="mt-6 flex items-center">
                    <div className="text-sm text-gray-500">
                      <time dateTime={post.date}>{post.date}</time>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;

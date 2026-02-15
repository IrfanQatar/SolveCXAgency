
import React, { useState } from 'react';

type Section = 'home' | 'services' | 'theme' | 'blog' | 'seo';

const AdminPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeContentEditor />;
      case 'services':
        return <ServicesContentEditor />;
      case 'theme':
        return <ThemeEditor />;
      case 'blog':
        return <BlogManager />;
      case 'seo':
        return <SeoManager />;
      default:
        return null;
    }
  };

  const NavButton: React.FC<{ sectionId: Section; children: React.ReactNode }> = ({ sectionId, children }) => (
    <button
      onClick={() => setActiveSection(sectionId)}
      className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        activeSection === sectionId ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-white mb-8">Admin Dashboard</h1>
        <div className="md:grid md:grid-cols-12 md:gap-8">
          <aside className="md:col-span-3 lg:col-span-2">
            <nav className="space-y-2">
              <NavButton sectionId="home">Home Page</NavButton>
              <NavButton sectionId="services">Services Page</NavButton>
              <NavButton sectionId="theme">Theme Customization</NavButton>
              <NavButton sectionId="blog">Blog Management</NavButton>
              <NavButton sectionId="seo">SEO Settings</NavButton>
            </nav>
          </aside>
          <main className="md:col-span-9 lg:col-span-10 mt-8 md:mt-0">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
              {renderSection()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

const FormField: React.FC<{ label: string; value: string; type?: 'text' | 'textarea' }> = ({ label, value, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
    {type === 'textarea' ? (
      <textarea defaultValue={value} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-cyan-500 focus:border-cyan-500" rows={3}></textarea>
    ) : (
      <input type="text" defaultValue={value} className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-cyan-500 focus:border-cyan-500" />
    )}
  </div>
);

const HomeContentEditor = () => (
  <div>
    <h2 className="text-xl font-bold text-white mb-4">Edit Home Page</h2>
    <div className="space-y-4">
      <FormField label="Hero Headline" value="The Bridge Between Legacy CCaaS and Agentic AI." />
      <FormField label="Hero Subheadline" value="Expert implementation for Cisco, AWS, and Genesys..." type="textarea" />
      <FormField label="Enterprise Services Heading" value="Modernize Your Infrastructure" />
      <FormField label="SMB AI Products Heading" value="Your 24/7 Humanless Office" />
      <button className="bg-cyan-600 text-white px-4 py-2 rounded-md hover:bg-cyan-700">Save Changes</button>
    </div>
  </div>
);

const ServicesContentEditor = () => (
  <div>
    <h2 className="text-xl font-bold text-white mb-4">Edit Services Page</h2>
    <div className="space-y-4">
      <FormField label="Cisco UCCE/UCCX Title" value="Cisco UCCE/UCCX Solutions" />
      <FormField label="Cisco UCCE/UCCX Description" value="Enhance your on-premise Cisco contact center..." type="textarea" />
      <FormField label="Amazon Connect Title" value="Amazon Connect" />
      <button className="bg-cyan-600 text-white px-4 py-2 rounded-md hover:bg-cyan-700">Save Changes</button>
    </div>
  </div>
);

const ThemeEditor = () => (
  <div>
    <h2 className="text-xl font-bold text-white mb-4">Theme Customization</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Primary Color</label>
        <input type="color" defaultValue="#22d3ee" className="w-full h-10 p-1 bg-gray-700 border border-gray-600 rounded-md" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Font Family</label>
        <select className="w-full bg-gray-700 text-white rounded-md p-2 border border-gray-600">
          <option>Sans-serif</option>
          <option>Serif</option>
          <option>Monospace</option>
        </select>
      </div>
    </div>
    <button className="mt-4 bg-cyan-600 text-white px-4 py-2 rounded-md hover:bg-cyan-700">Save Theme</button>
  </div>
);

const BlogManager = () => (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">Blog Manager</h2>
      <button className="mb-4 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Create New Post</button>
      <div className="space-y-2">
        <div className="bg-gray-700 p-3 rounded-md flex justify-between items-center">
            <p className="text-white">The Future of CX: Integrating AI</p>
            <div>
                <button className="text-sm text-cyan-400 hover:underline">Edit</button>
                <button className="text-sm text-red-400 hover:underline ml-4">Delete</button>
            </div>
        </div>
         <div className="bg-gray-700 p-3 rounded-md flex justify-between items-center">
            <p className="text-white">5 Reasons to Migrate to the Cloud</p>
            <div>
                <button className="text-sm text-cyan-400 hover:underline">Edit</button>
                <button className="text-sm text-red-400 hover:underline ml-4">Delete</button>
            </div>
        </div>
      </div>
    </div>
);

const SeoManager = () => (
    <div>
        <h2 className="text-xl font-bold text-white mb-4">SEO Settings</h2>
        <p className="text-gray-400 mb-4">Edit meta titles and descriptions for each page.</p>
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mt-2">Home Page</h3>
            <FormField label="Meta Title" value="SolveCX | AI Agency for CCaaS and Customer Experience" />
            <FormField label="Meta Description" value="Expert implementation for Cisco, AWS, and Genesys..." type="textarea" />
             <h3 className="text-lg font-semibold text-white mt-2">Services Page</h3>
            <FormField label="Meta Title" value="Services | SolveCX" />
        </div>
        <button className="mt-4 bg-cyan-600 text-white px-4 py-2 rounded-md hover:bg-cyan-700">Save SEO Data</button>
    </div>
);


export default AdminPage;

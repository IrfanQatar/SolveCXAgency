
import React from 'react';
import { Link } from 'react-router-dom';
import { CiscoLogo, AwsLogo, GenesysLogo, WebexLogo, TwilioLogo } from '../components/icons';

const HeroSection: React.FC = () => (
    <div className="relative overflow-hidden bg-gray-900 pt-16 sm:pt-24 lg:pt-32">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-cyan-900/30 opacity-60"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                <span className="block">The Bridge Between Legacy CCaaS</span>
                <span className="block text-cyan-400">and Agentic AI.</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 sm:text-xl">
                Expert implementation for Cisco, AWS, and Genesys. Advanced AI Agents for the modern SMB. We don’t just build contact centers; we solve them.
            </p>
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/contact" className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 md:py-4 md:text-lg md:px-10 transition-transform hover:scale-105">
                    Consult an Expert
                </Link>
                <a href="#" className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-gray-600 text-base font-medium rounded-md text-cyan-400 bg-gray-800/50 hover:bg-gray-800 md:py-4 md:text-lg md:px-10 transition-transform hover:scale-105">
                    Watch AI Demo
                </a>
            </div>
        </div>
        <div className="relative mt-16 sm:mt-24 lg:mt-32 pb-16">
            <div className="absolute inset-0 h-1/2 bg-gray-900"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <img className="rounded-lg shadow-2xl" src="https://picsum.photos/1024/576?grayscale" alt="AI Dashboard" />
                </div>
            </div>
        </div>
    </div>
);

const TrustBar: React.FC = () => (
    <div className="bg-gray-900 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                    Specialists in World-Class Platforms
                </h2>
                <div className="mt-8 flex justify-center items-center space-x-8 sm:space-x-12 flex-wrap">
                    <CiscoLogo className="h-10 text-gray-500 hover:text-white transition-colors" />
                    <AwsLogo className="h-12 text-gray-500 hover:text-white transition-colors" />
                    <GenesysLogo className="h-12 text-gray-500 hover:text-white transition-colors" />
                    <WebexLogo className="h-12 text-gray-500 hover:text-white transition-colors" />
                    <TwilioLogo className="h-10 text-gray-500 hover:text-white transition-colors" />
                </div>
            </div>
        </div>
    </div>
);

const EnterpriseServicesSection: React.FC = () => (
    <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
                <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">Enterprise Services</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                    Modernize Your Infrastructure
                </p>
                <p className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">
                    Moving from Cisco UCCE/UCCX to the cloud? We specialize in complex migrations preserving business logic while unlocking AI potential.
                </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-medium text-white">Cloud Migration → Webex or Amazon Connect</h3>
                    <p className="mt-2 text-base text-gray-400">Seamlessly transition your on-premise contact center to a modern, scalable cloud platform with zero downtime.</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-medium text-white">Custom CRM Integrations (Salesforce/ServiceNow)</h3>
                    <p className="mt-2 text-base text-gray-400">Empower your agents with unified customer data through deep integrations with your existing CRM systems.</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
                    <h3 className="text-lg font-medium text-white">Managed CCaaS Support (24/7)</h3>
                    <p className="mt-2 text-base text-gray-400">Our expert team provides round-the-clock support to ensure your contact center runs at peak performance.</p>
                </div>
            </div>
        </div>
    </section>
);

const CiscoExpertiseSection: React.FC = () => (
    <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">Cisco Expertise</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                    Maximize Your Cisco Investment
                </p>
                <p className="mt-4 text-xl text-gray-400">
                    Stay on-premise, go AI-first.
                </p>
                <div className="mt-8 space-y-6">
                    <p className="text-lg text-gray-300">Custom Finesse Gadgets (Agent Desktop Tools)</p>
                    <p className="text-lg text-gray-300">Conversational AI IVR for On-Prem Cisco</p>
                    <p className="text-lg text-gray-300">Agent Co-Pilot with transcription inside secure networks</p>
                </div>
                 <p className="mt-8 text-2xl font-semibold text-cyan-300 italic">"Your Network, Our Intelligence."</p>
            </div>
            <div className="flex justify-center">
                <img src="https://picsum.photos/500/500?grayscale&blur=1" alt="Cisco Network" className="rounded-lg shadow-2xl" />
            </div>
        </div>
    </section>
);


const SmbAiProductsSection: React.FC = () => (
    <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
                <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">SMB AI Products</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                    Your 24/7 Humanless Office
                </p>
                <p className="mt-4 max-w-3xl text-xl text-gray-400 lg:mx-auto">
                    Deploy multilingual AI agents handling bookings, FAQs, and support in English, Qatari Arabic, Urdu, Hindi, Spanish, and more.
                </p>
            </div>
             <div className="mt-12 grid gap-8 md:grid-cols-3">
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center">
                    <h3 className="text-lg font-medium text-white">Conversational Voice IVR Automation</h3>
                    <p className="mt-2 text-base text-gray-400">Natural language IVR that understands intent and resolves customer queries without agent intervention.</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center">
                    <h3 className="text-lg font-medium text-white">Omnichannel Bots (WhatsApp, Web, Social)</h3>
                    <p className="mt-2 text-base text-gray-400">Engage customers on their preferred channels with consistent and intelligent AI-powered conversations.</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center">
                    <h3 className="text-lg font-medium text-white">Arabic Dialect Understanding AI</h3>
                    <p className="mt-2 text-base text-gray-400">Our specialized AI models comprehend various Arabic dialects for superior regional customer experience.</p>
                </div>
            </div>
        </div>
    </section>
);


const ArabicAiAdvantageSection: React.FC = () => (
    <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 to-purple-900/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                AI That Speaks Your Language
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300">
                SolveCX AI masters Arabic dialects (Khaleeji, Levantine, Egyptian) alongside fluent English for truly localized AI experiences.
            </p>
            <div className="mt-10">
                <Link to="/ai-products" className="inline-block px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-cyan-400 hover:bg-cyan-300 transition-colors">
                    Explore Language Capabilities
                </Link>
            </div>
        </div>
    </section>
);


const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <EnterpriseServicesSection />
      <CiscoExpertiseSection />
      <SmbAiProductsSection />
      <ArabicAiAdvantageSection />
    </>
  );
};

export default HomePage;

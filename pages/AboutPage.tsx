
import React from 'react';

const PageHeader = () => (
    <div className="bg-gray-800/50 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">About SolveCX</h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300 sm:text-xl">
                We are a team of passionate engineers, AI specialists, and CX strategists dedicated to solving the complex challenges of modern customer communication.
            </p>
        </div>
    </div>
);

const teamMembers = [
    { name: 'Malik Irfan', role: 'CEO & Founder', imageUrl: 'https://picsum.photos/seed/ceo/400/400' },
    { name: 'Jane Smith', role: 'Head of AI Development', imageUrl: 'https://picsum.photos/seed/ai-head/400/400' },
    { name: 'Sam Wilson', role: 'Lead CCaaS Architect', imageUrl: 'https://picsum.photos/seed/architect/400/400' },
    { name: 'Emily Brown', role: 'Director of Customer Success', imageUrl: 'https://picsum.photos/seed/success/400/400' },
];


const AboutPage: React.FC = () => {
    return (
        <div className="bg-gray-900">
            <PageHeader />
            <div className="py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
                        <div>
                            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Our Mission</h2>
                            <p className="mt-4 text-lg text-gray-400">
                                To empower businesses of all sizes with intelligent, automated, and empathetic communication solutions. We believe technology should enhance human connection, not replace it. We bridge the gap between powerful legacy systems and the future of agentic AI, ensuring our clients are always ahead of the curve.
                            </p>
                            <p className="mt-4 text-lg text-gray-400">
                                Our vision is a world where every customer interaction is seamless, personalized, and effective, regardless of the channel or language.
                            </p>
                        </div>
                        <div className="mt-10 lg:mt-0">
                            <img className="rounded-lg shadow-2xl" src="https://picsum.photos/seed/mission/600/500" alt="Team working" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-gray-800/50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Meet Our Leadership</h2>
                        <p className="mt-4 text-lg text-gray-400">The experts guiding our vision and your success.</p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
                        {teamMembers.map(member => (
                            <div key={member.name} className="text-center">
                                <img className="mx-auto h-40 w-40 rounded-full object-cover" src={member.imageUrl} alt={member.name} />
                                <div className="mt-4">
                                    <h3 className="text-lg font-medium text-white">{member.name}</h3>
                                    <p className="text-cyan-400">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;

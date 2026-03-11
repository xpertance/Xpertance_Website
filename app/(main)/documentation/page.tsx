import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Book, Code, Server, Shield, Database, Webhook, ArrowRight, FileCode } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: "Documentation | Xpertance",
    description: "Technical specs, API reference, and integration guides."
};

const docs = [
    {
        title: 'API Reference',
        desc: 'Complete documentation for the Xpertance REST API.',
        icon: <Code className="w-6 h-6 text-indigo-600" />,
        bg: 'bg-indigo-50'
    },
    {
        title: 'Webhooks',
        desc: 'Listen for real-time events and automate workflows.',
        icon: <Webhook className="w-6 h-6 text-purple-600" />,
        bg: 'bg-purple-50'
    },
    {
        title: 'Authentication',
        desc: 'Secure your integrations with OAuth2 and API keys.',
        icon: <Shield className="w-6 h-6 text-emerald-600" />,
        bg: 'bg-emerald-50'
    },
    {
        title: 'Database Sync',
        desc: 'Guide to syncing Xpertance data with your internal systems.',
        icon: <Database className="w-6 h-6 text-blue-600" />,
        bg: 'bg-blue-50'
    }
];

export default function DocumentationPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />

            {/* Mobile Title (hidden on large screens) */}
            <div className="lg:hidden container mx-auto px-4 pt-24 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Documentation</h1>
                <p className="text-gray-600">Explore our technical resources.</p>
            </div>

            <main className="flex-1 py-12 lg:py-24 flex container mx-auto px-4 max-w-7xl">

                {/* Sidebar Nav */}
                <div className="hidden lg:block w-64 border-r border-gray-100 pr-8 mr-12 sticky top-24 h-fit">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                            <FileCode className="w-5 h-5 text-emerald-600" />
                        </div>
                        <span className="font-bold text-gray-900 text-lg">Docs</span>
                    </div>

                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Getting Started</h3>
                    <ul className="space-y-3 mb-10">
                        <li><Link href="#" className="flex items-center text-indigo-600 font-semibold bg-indigo-50 px-3 py-2 rounded-lg -ml-3"><Book className="w-4 h-4 mr-3" /> Introduction</Link></li>
                        <li><Link href="#" className="flex items-center text-gray-600 hover:text-gray-900 px-3 py-2 hover:bg-gray-50 rounded-lg -ml-3 transition-colors"><Server className="w-4 h-4 mr-3" /> Quickstart</Link></li>
                    </ul>

                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Core Concepts</h3>
                    <ul className="space-y-1">
                        <li><Link href="#" className="text-gray-600 hover:text-gray-900 block px-3 py-2 hover:bg-gray-50 rounded-lg -ml-3 transition-colors">Pagination</Link></li>
                        <li><Link href="#" className="text-gray-600 hover:text-gray-900 block px-3 py-2 hover:bg-gray-50 rounded-lg -ml-3 transition-colors">Rate Limits</Link></li>
                        <li><Link href="#" className="text-gray-600 hover:text-gray-900 block px-3 py-2 hover:bg-gray-50 rounded-lg -ml-3 transition-colors">Errors</Link></li>
                        <li><Link href="#" className="text-gray-600 hover:text-gray-900 block px-3 py-2 hover:bg-gray-50 rounded-lg -ml-3 transition-colors">Versioning</Link></li>
                    </ul>
                </div>

                {/* Content Area */}
                <div className="flex-1 max-w-4xl">
                    <div className="hidden lg:block mb-16">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">Xpertance Documentation</h1>
                        <p className="text-xl text-gray-600">Everything you need to integrate, automate, and build with Xpertance platforms.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 mt-8 lg:mt-0">
                        {docs.map((doc) => (
                            <div key={doc.title} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${doc.bg}`}>
                                    {doc.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">{doc.title}</h3>
                                <p className="text-gray-600 mb-8 flex-1">{doc.desc}</p>
                                <div className="text-indigo-600 font-semibold flex items-center mt-auto">
                                    Read more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Code example section */}
                    <div className="mb-16">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Integration</h2>
                        <div className="bg-[#0D1117] rounded-2xl p-6 overflow-x-auto shadow-2xl border border-gray-800">
                            <div className="flex gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <pre className="text-sm font-mono leading-relaxed">
                                <span className="text-pink-400">const</span> <span className="text-blue-400">response</span> <span className="text-gray-300">=</span> <span className="text-pink-400">await</span> <span className="text-yellow-200">fetch</span><span className="text-gray-300">(</span><span className="text-green-300">'https://api.xpertance.com/v1/users'</span><span className="text-gray-300">, {'{'}</span><br />
                                <span className="text-blue-300 ml-4">method:</span> <span className="text-green-300">'GET'</span><span className="text-gray-300">,</span><br />
                                <span className="text-blue-300 ml-4">headers:</span> <span className="text-gray-300">{'{'}</span><br />
                                <span className="text-green-300 ml-8">'Authorization'</span><span className="text-gray-300">:</span> <span className="text-green-300">\`Bearer {'${API_KEY}'}\`</span><span className="text-gray-300">,</span><br />
                                <span className="text-green-300 ml-8">'Content-Type'</span><span className="text-gray-300">:</span> <span className="text-green-300">'application/json'</span><br />
                                <span className="text-gray-300 ml-4">{'}'}</span><br />
                                <span className="text-gray-300">{'}'});</span>
                            </pre>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 lg:p-12">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Need technical support?</h3>
                        <p className="text-gray-600 mb-8 text-lg">If you can't find what you're looking for, our engineering team is ready to help via email or our developer Discord.</p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold shadow-sm transition-all focus:ring-4 focus:ring-gray-100">
                                Submit a Ticket
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

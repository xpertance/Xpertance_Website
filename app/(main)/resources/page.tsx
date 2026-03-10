import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { BookOpen, FileText, ArrowRight, Video, FileCode } from 'lucide-react';

export const metadata = {
    title: "Resources | Xpertance",
    description: "Helpful resources, guides, and tools to grow your business."
};

const resources = [
    {
        title: 'Blog Articles',
        desc: 'Read the latest trends, tips, and strategies.',
        icon: <BookOpen className="w-8 h-8 text-indigo-600" />,
        link: '/blog',
        bg: 'bg-indigo-50'
    },
    {
        title: 'Case Studies',
        desc: 'Real success stories from our clients.',
        icon: <FileText className="w-8 h-8 text-purple-600" />,
        link: '/case-studies',
        bg: 'bg-purple-50'
    },
    {
        title: 'Guides',
        desc: 'In-depth manuals for managing your business smartly.',
        icon: <Video className="w-8 h-8 text-blue-600" />,
        link: '/guides',
        bg: 'bg-blue-50'
    },
    {
        title: 'Documentation',
        desc: 'Technical specs and integration guides.',
        icon: <FileCode className="w-8 h-8 text-emerald-600" />,
        link: '/documentation',
        bg: 'bg-emerald-50'
    }
];

export default function ResourcesPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Resources to Grow Your Business</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover guides, stories, and tools to help you succeed.</p>
                </div>

                {/* Resources Grid */}
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {resources.map((res) => (
                            <Link key={res.title} href={res.link} className="block group">
                                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl hover:shadow-2xl transition-all h-full">
                                    <div className={`w-16 h-16 rounded-2xl ${res.bg} flex items-center justify-center mb-6`}>
                                        {res.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{res.title}</h3>
                                    <p className="text-gray-600 mb-6">{res.desc}</p>
                                    <div className="flex items-center text-indigo-600 font-semibold">
                                        Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

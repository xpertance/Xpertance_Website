import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Play, ArrowRight, Video } from 'lucide-react';

export const metadata = {
    title: "Guides | Xpertance",
    description: "In-depth manuals and video guides for managing your business smartly."
};

const guides = [
    {
        title: 'Getting Started with Xpertance',
        desc: 'Learn the basics of navigating the dashboard and setting up your profile.',
        duration: '10 min',
        image: 'bg-gradient-to-br from-blue-400 to-indigo-500',
    },
    {
        title: 'Advanced Reporting & Analytics',
        desc: 'Master the art of creating custom reports and understanding your data.',
        duration: '15 min',
        image: 'bg-gradient-to-br from-purple-400 to-pink-500',
    },
    {
        title: 'Setting up Employee Schedules',
        desc: 'A complete walkthrough on managing shifts and time-off requests.',
        duration: '8 min',
        image: 'bg-gradient-to-br from-emerald-400 to-teal-500',
    },
    {
        title: 'Integrating Payment Gateways',
        desc: 'Step-by-step guide to connecting Stripe and PayPal to your POS.',
        duration: '12 min',
        image: 'bg-gradient-to-br from-orange-400 to-red-500',
    },
    {
        title: 'Automating Customer Communications',
        desc: 'Set up triggered emails and SMS notifications for your clients.',
        duration: '9 min',
        image: 'bg-gradient-to-br from-cyan-400 to-blue-500',
    },
    {
        title: 'Multi-Branch Management',
        desc: 'Learn how to easily toggle and manage multiple locations from one view.',
        duration: '14 min',
        image: 'bg-gradient-to-br from-fuchsia-400 to-purple-500',
    }
];

export default function GuidesPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Video className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Video Guides & Manuals</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Master Xpertance with our step-by-step video tutorials and in-depth walkthroughs.</p>
                </div>

                {/* Guides Grid */}
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {guides.map((guide) => (
                            <div key={guide.title} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col group cursor-pointer hover:shadow-2xl transition-all h-full">
                                <div className={`h-48 w-full ${guide.image} relative flex items-center justify-center`}>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>

                                    {/* Play Button */}
                                    <div className="w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg border border-white/40">
                                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                                    </div>

                                    {/* Duration Badge */}
                                    <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-md border border-white/10 flex items-center gap-1.5">
                                        {guide.duration}
                                    </div>
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">{guide.title}</h3>
                                    <p className="text-gray-600 mb-6 flex-1">{guide.desc}</p>
                                    <div className="text-indigo-600 font-semibold flex items-center group-hover:gap-2 transition-all">
                                        Watch Video <ArrowRight className="w-4 h-4 ml-2" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

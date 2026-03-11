import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowRight } from 'lucide-react';

export const metadata = {
    title: "Case Studies | Xpertance",
    description: "Real Business Success Stories from Xpertance clients."
};

const caseStudies = [
    {
        title: 'College ERP Implementation',
        industry: 'Education',
        problem: 'Manual student enrollment and fee collection caused massive delays.',
        solution: 'Deployed full Xpertance ERP suite with payment gateway integration.',
        results: 'Reduced processing time by 75% and improved fee collection by 40%.',
        bg: 'bg-blue-50'
    },
    {
        title: 'Retail POS Transformation',
        industry: 'Retail',
        problem: 'Inventory mismatch leading to stockouts and lost revenue.',
        solution: 'Implemented real-time synced Xpertance POS across 5 locations.',
        results: 'Zero stockouts reported in 6 months, +22% overall sales.',
        bg: 'bg-emerald-50'
    },
    {
        title: 'Salon Management Automation',
        industry: 'Hospitality',
        problem: 'Double-booked appointments and poor staff scheduling tracking.',
        solution: 'Launched centralized booking system and staff shift manager.',
        results: '100% elimination of double-bookings, +30% customer retention.',
        bg: 'bg-purple-50'
    }
];

export default function CaseStudiesPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Real Business Success Stories</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover how organizations have transformed their operations with Xpertance.</p>
                </div>

                {/* Case Studies */}
                <div className="container mx-auto px-4 max-w-5xl space-y-8">
                    {caseStudies.map((study) => (
                        <div key={study.title} className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                            <div className={`w-full md:w-1/3 h-48 rounded-2xl flex items-center justify-center p-6 text-center shadow-inner ${study.bg}`}>
                                <div>
                                    <div className="text-indigo-600 font-bold mb-2 uppercase tracking-wide text-sm">{study.industry}</div>
                                    <h3 className="text-2xl font-bold text-gray-900">{study.title}</h3>
                                </div>
                            </div>
                            <div className="w-full md:w-2/3 space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Problem</h4>
                                    <p className="text-gray-900">{study.problem}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-indigo-500 uppercase tracking-wide">Solution</h4>
                                    <p className="text-gray-900">{study.solution}</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-emerald-500 uppercase tracking-wide">Results</h4>
                                    <p className="text-gray-900 font-medium">{study.results}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="container mx-auto px-4 text-center mt-24">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-12 max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">See How Xpertance Can Help Your Business</h2>
                        <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/30 flex items-center gap-2 mx-auto">
                            Get Started Now <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

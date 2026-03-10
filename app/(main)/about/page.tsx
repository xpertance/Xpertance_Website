import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Target, Zap, TrendingUp, Building2, GraduationCap, Users } from 'lucide-react';

export const metadata = {
    title: "About Us | Xpertance",
    description: "Learn more about Xpertance and our mission to simplify management."
};

export default function AboutPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">About Xpertance</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Building the future of business operations.</p>
                </div>

                {/* Mission Section */}
                <div className="container mx-auto px-4 max-w-4xl mb-24 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                    <p className="text-xl text-gray-700 leading-relaxed">
                        Xpertance helps businesses streamline operations through powerful digital management tools. We believe that with the right technology, any organization can reach its full potential, scaling efficiently without compromising on quality or experience.
                    </p>
                </div>

                {/* Why Choose Us */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 py-24 mb-24">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Why Choose Xpertance</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-white rounded-3xl p-8 shadow-xl">
                                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
                                    <TrendingUp className="w-7 h-7 text-indigo-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Scalable ERP solutions</h3>
                                <p className="text-gray-600">Our platforms grow with you, whether you represent a small startup or a large multi-branch enterprise.</p>
                            </div>
                            <div className="bg-white rounded-3xl p-8 shadow-xl">
                                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                                    <Zap className="w-7 h-7 text-purple-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">AI-powered insights</h3>
                                <p className="text-gray-600">Leverage intelligent analytics and automation to make data-driven decisions that propel your business forward.</p>
                            </div>
                            <div className="bg-white rounded-3xl p-8 shadow-xl">
                                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                                    <Target className="w-7 h-7 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Industry-specific tools</h3>
                                <p className="text-gray-600">We don't believe in one-size-fits-all. Get customized tools specifically formulated for your sector.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Industries Served */}
                <div className="container mx-auto px-4 max-w-6xl mb-12 flex flex-col items-center">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Industries Served</h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm px-6 py-4 rounded-xl">
                            <GraduationCap className="text-indigo-600" /> <span className="font-semibold text-gray-800">Education</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm px-6 py-4 rounded-xl">
                            <Building2 className="text-purple-600" /> <span className="font-semibold text-gray-800">Hospitality</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm px-6 py-4 rounded-xl">
                            <Zap className="text-emerald-600" /> <span className="font-semibold text-gray-800">Retail</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm px-6 py-4 rounded-xl">
                            <Users className="text-pink-600" /> <span className="font-semibold text-gray-800">Salons</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm px-6 py-4 rounded-xl">
                            <TrendingUp className="text-blue-600" /> <span className="font-semibold text-gray-800">HR Management</span>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

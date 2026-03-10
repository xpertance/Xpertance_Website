import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Check } from 'lucide-react';

export const metadata = {
    title: "Pricing | Xpertance",
    description: "Explore pricing plans for Xpertance business management solutions."
};

const plans = [
    {
        name: 'Starter',
        desc: 'Basic ERP tools for small teams getting started.',
        price: '$49',
        features: ['Basic ERP tools', 'Student/employee management', 'Basic reporting', 'Email support'],
        buttonText: 'Get Started',
        popular: false,
    },
    {
        name: 'Professional',
        desc: 'Advanced tools for growing businesses.',
        price: '$99',
        features: ['Advanced analytics', 'Automation tools', 'Multi-branch support', 'Priority email & chat'],
        buttonText: 'Get Started',
        popular: true,
    },
    {
        name: 'Enterprise',
        desc: 'Full-suite management for large organizations.',
        price: 'Custom',
        features: ['Full business suite', 'Custom integrations', 'Dedicated support', 'Unlimited users'],
        buttonText: 'Get Started',
        popular: false,
    }
];

export default function PricingPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Simple Pricing for Every Business</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose the right plan for your business management needs.</p>
                </div>

                {/* Pricing Cards */}
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan) => (
                            <div key={plan.name} className={`bg-white rounded-3xl p-8 shadow-xl border-2 ${plan.popular ? 'border-indigo-600 relative' : 'border-gray-100'}`}>
                                {plan.popular && (
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-gray-600 mb-6">{plan.desc}</p>
                                <div className="text-4xl font-bold text-gray-900 mb-8">{plan.price}<span className="text-lg text-gray-500 font-normal">/mo</span></div>

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3 text-gray-700">
                                            <div className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0">
                                                <Check className="w-4 h-4 text-indigo-600" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full py-4 rounded-lg font-semibold transition-all ${plan.popular ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/30' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'}`}>
                                    {plan.buttonText}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="container mx-auto px-4 text-center mt-24">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-12 max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Start Managing Your Business Smarter Today</h2>
                        <p className="text-xl text-gray-600 mb-8">Join thousands of businesses that trust Xpertance.</p>
                        <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/30">
                            Create Free Account
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

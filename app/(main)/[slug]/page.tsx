import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Define the content for the basic pages based on slug
const pageDetails: Record<string, { title: string; desc: string }> = {
    pricing: { title: 'Pricing', desc: 'Simple, transparent pricing for all business sizes.' },
    resources: { title: 'Resources', desc: 'Helpful resources, guides, and tools to grow your business.' },
    about: { title: 'About Us', desc: 'Learn more about Xpertance and our mission to simplify management.' },
    contact: { title: 'Contact Us', desc: 'Get in touch with our team for questions or support.' },
    blog: { title: 'Our Blog', desc: 'Read the latest updates, tips, and trends.' },
    'case-studies': { title: 'Case Studies', desc: 'See how our clients have achieved remarkable growth.' },
    login: { title: 'Log In', desc: 'Welcome back. Enter your credentials to access your account.' },
    signup: { title: 'Sign Up', desc: 'Get started today. Create your account and join us.' },
    careers: { title: 'Careers', desc: 'Join our team and help us build the future of management.' },
    press: { title: 'Press', desc: 'News and announcements from Xpertance.' },
    news: { title: 'News', desc: 'Check out the latest news about our products and company.' },
    'help-center': { title: 'Help Center', desc: 'Find answers, guides, and contact support.' },
    documentation: { title: 'Documentation', desc: 'Technical documentation for our products.' },
    'api-reference': { title: 'API Reference', desc: 'Integrate with Xpertance using our API.' },
    community: { title: 'Community', desc: 'Join the conversation with other Xpertance users.' },
    'privacy-policy': { title: 'Privacy Policy', desc: 'How we handle and protect your data.' },
    'terms-of-service': { title: 'Terms of Service', desc: 'The rules and guidelines for using our services.' },
    'cookie-policy': { title: 'Cookie Policy', desc: 'Information about how we use cookies on our site.' },
    gdpr: { title: 'GDPR Compliance', desc: 'Our commitment to data privacy and security.' }
};

export default async function GenericPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;

    const content = pageDetails[slug.toLowerCase()] || {
        title: slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' '),
        desc: 'This page is currently under construction.'
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />

            <main className="flex-1">
                {/* Dynamic Hero Section */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 py-24 border-b border-gray-100">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            {content.title}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            {content.desc}
                        </p>

                        {(slug === 'login' || slug === 'signup' || slug === 'contact') && (
                            <div className="mt-8 flex justify-center gap-4">
                                <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/30">
                                    {slug === 'contact' ? 'Send a Message' : slug === 'login' ? 'Log In to Dashboard' : 'Create Free Account'}
                                </button>
                            </div>
                        )}

                        {(slug === 'pricing' || slug === 'case-studies') && (
                            <div className="mt-8 flex justify-center gap-4">
                                <button className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-semibold shadow-sm">
                                    Talk to Sales
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

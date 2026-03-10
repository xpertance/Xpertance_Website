import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';

export const metadata = {
    title: "Blog | Xpertance",
    description: "Insights & Business Strategies for growth and management."
};

const posts = [
    {
        title: 'Best ERP Systems for Educational Institutions',
        desc: 'Discover how modern ERP solutions are revolutionizing student and staff management.',
        image: 'bg-gradient-to-br from-blue-400 to-indigo-500',
        category: 'Education',
        slug: 'best-erp-systems-educational-institutions'
    },
    {
        title: 'How Retail POS Improves Store Efficiency',
        desc: 'Learn the key benefits of upgrading your retail point-of-sale system today.',
        image: 'bg-gradient-to-br from-purple-400 to-pink-500',
        category: 'Retail',
        slug: 'how-retail-pos-improves-store-efficiency'
    },
    {
        title: 'Digital Transformation for Small Businesses',
        desc: 'A comprehensive guide to taking your small business operations fully digital.',
        image: 'bg-gradient-to-br from-emerald-400 to-teal-500',
        category: 'Strategy',
        slug: 'digital-transformation-small-businesses'
    }
];

export default function BlogPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 py-24">
                {/* Hero Section */}
                <div className="container mx-auto px-4 text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Insights & Business Strategies</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Latest news, tips, and trends from our experts to yours.</p>
                </div>

                {/* Blog Grid */}
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {posts.map((post) => (
                            <div key={post.title} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col h-full group">
                                <div className={`h-48 w-full ${post.image}`}></div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="text-sm font-semibold text-indigo-600 mb-3 uppercase tracking-wider">{post.category}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">{post.title}</h3>
                                    <p className="text-gray-600 mb-6 flex-1 line-clamp-3">{post.desc}</p>
                                    <Link href={`/blog/${post.slug}`} className="text-left font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors flex items-center">
                                        Read Article &rarr;
                                    </Link>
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

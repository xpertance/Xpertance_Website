import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { notFound } from 'next/navigation';

const posts = [
    {
        title: 'Best ERP Systems for Educational Institutions',
        desc: 'Discover how modern ERP solutions are revolutionizing student and staff management.',
        image: 'bg-gradient-to-br from-blue-400 to-indigo-500',
        category: 'Education',
        slug: 'best-erp-systems-educational-institutions',
        author: 'Sarah Jenkins',
        date: 'Oct 12, 2026',
        readTime: '6 min read',
        content: `
            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">The Evolution of Education Management</h2>
            <p class="mb-6 text-gray-700 text-lg leading-relaxed">Educational institutions face increasingly complex administrative challenges. From managing enrollments and tracking attendance to handling complex fee structures and facilitating communication between teachers, parents, and students, the traditional paper-based or disjointed software approaches are no longer sufficient.</p>
            
            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Key Features to Look For</h3>
            <p class="mb-4 text-gray-700 text-lg leading-relaxed">Modern ERP systems bring everything under one unified roof. When evaluating an ERP for your school or college, there are several key features you must prioritize:</p>
            <ul class="list-disc pl-8 space-y-3 mb-8 text-gray-700 text-lg">
                <li><strong class="text-gray-900">Unified Student Information System (SIS):</strong> A single source of truth for all student data, academic records, and communications.</li>
                <li><strong class="text-gray-900">Automated Fee Management:</strong> Integration with payment gateways to streamline collections, generate automated reminders, and provide real-time financial reporting.</li>
                <li><strong class="text-gray-900">Learning Management System (LMS) Integration:</strong> Seamless connection between administrative tasks and academic delivery, allowing teachers to manage grading and assignments alongside attendance.</li>
            </ul>

            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Why Integration Matters</h3>
            <p class="mb-8 text-gray-700 text-lg leading-relaxed">The true power of an ERP lies not just in digitizing records, but in connecting workflows. For example, when a student pays their semester fee, the system should automatically update their financial ledger, notify the accounting department, and instantly grant them access to their online course materials.</p>

            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">Conclusion</h2>
            <p class="text-gray-700 text-lg leading-relaxed">Investing in a robust ERP system like Xpertance is no longer an optional upgrade for educational institutions; it is a fundamental requirement for operating efficiently and scaling successfully in today's digital-first environment.</p>
        `
    },
    {
        title: 'How Retail POS Improves Store Efficiency',
        desc: 'Learn the key benefits of upgrading your retail point-of-sale system today.',
        image: 'bg-gradient-to-br from-purple-400 to-pink-500',
        category: 'Retail',
        slug: 'how-retail-pos-improves-store-efficiency',
        author: 'Michael Chen',
        date: 'Oct 18, 2026',
        readTime: '5 min read',
        content: `
            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">Beyond the Cash Register</h2>
            <p class="mb-6 text-gray-700 text-lg leading-relaxed">A Point of Sale (POS) system does much more than just ring up customers. Today it acts as the central nervous system of a retail operation, directly impacting how efficiently a store runs, how inventory is managed, and how customers experience the transaction process.</p>
            
            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Real-time Inventory Management</h3>
            <p class="mb-8 text-gray-700 text-lg leading-relaxed">One of the most significant advantages of a modern POS is its ability to sync inventory in real-time. Whether a sale happens in-store or online, the inventory levels are updated instantly across all platforms. This zero-delay communication prevents stockouts, reduces over-ordering, and ensures your staff always knows exactly what is available in the back room without having to leave the customer's side.</p>

            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Enhanced Customer Experience</h3>
            <p class="mb-8 text-gray-700 text-lg leading-relaxed">Speed is critical in retail. Modern POS systems process transactions rapidly, supporting various payment methods from contactless cards to mobile wallets. Additionally, they often feature built-in Customer Relationship Management (CRM) tools. This allows cashiers to instantly pull up a customer's purchase history, apply loyalty points, or suggest complementary products, making the interaction highly personalized and efficient.</p>

            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">Conclusion</h2>
            <p class="text-gray-700 text-lg leading-relaxed">Upgrading your retail POS is an investment in your store's operational efficiency and your customers' satisfaction. A unified system eliminates friction at checkout while providing the data necessary to make smart inventory and staffing decisions.</p>
        `
    },
    {
        title: 'Digital Transformation for Small Businesses',
        desc: 'A comprehensive guide to taking your small business operations fully digital.',
        image: 'bg-gradient-to-br from-emerald-400 to-teal-500',
        category: 'Strategy',
        slug: 'digital-transformation-small-businesses',
        author: 'Elena Rodriguez',
        date: 'Nov 02, 2026',
        readTime: '8 min read',
        content: `
            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">The Digital Imperative</h2>
            <p class="mb-6 text-gray-700 text-lg leading-relaxed">For small businesses, digital transformation often sounds like an expensive, enterprise-level buzzword. However, transitioning from manual processes to digital solutions is highly attainable and increasingly necessary to remain competitive, agile, and resilient.</p>

            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Where to Begin?</h3>
            <p class="mb-4 text-gray-700 text-lg leading-relaxed">The key to a successful digital transformation strategy is not trying to change everything at once. Start by identifying the bottlenecks that consume the most time or generate the most errors.</p>
            <ul class="list-disc pl-8 space-y-3 mb-8 text-gray-700 text-lg">
                <li><strong class="text-gray-900">Accounting and Invoicing:</strong> Moving away from spreadsheets to automated accounting software is usually the easiest and most impactful first step.</li>
                <li><strong class="text-gray-900">Customer Communications:</strong> Centralizing emails, social media messages, and support tickets into a unified inbox ensures no customer query falls through the cracks.</li>
                <li><strong class="text-gray-900">Operations Management:</strong> Utilizing an all-in-one management tool like Xpertance allows you to coordinate scheduling, project tracking, and team collaboration in one unified workspace.</li>
            </ul>

            <h3 class="text-2xl font-bold text-gray-900 mt-10 mb-5">Overcoming Resistance</h3>
            <p class="mb-8 text-gray-700 text-lg leading-relaxed">The biggest hurdle in digital transformation is often cultural, not technological. Ensure that your team understands <em>why</em> new tools are being implemented. Focus on how the new software will make their daily tasks easier and less prone to manual errors, rather than framing it merely as an efficiency mandate from management.</p>

            <h2 class="text-3xl font-bold text-gray-900 mt-12 mb-6">Looking Ahead</h2>
            <p class="text-gray-700 text-lg leading-relaxed">Digital transformation is an ongoing journey rather than a destination. By adopting flexible, scalable tools today, small businesses build a foundation that can adapt to the unknown challenges of tomorrow.</p>
        `
    }
];

function getPostBySlug(slug: string) {
    return posts.find(p => p.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const post = getPostBySlug(resolvedParams.slug);

    if (!post) {
        return {
            title: "Article Not Found | Xpertance"
        }
    }

    return {
        title: `${post.title} | Xpertance Blog`,
        description: post.desc
    }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const post = getPostBySlug(resolvedParams.slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />

            <main className="flex-1 pb-24">
                {/* Article Hero */}
                <div className={`w-full py-24 ${post.image}`}>
                    <div className="container mx-auto px-4 max-w-4xl pt-12">
                        <Link href="/blog" className="inline-flex items-center text-white/80 hover:text-white font-medium mb-8 transition-colors">
                            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Blog
                        </Link>

                        <div className="flex items-center gap-3 mb-6 flex-wrap">
                            <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wider uppercase">
                                {post.category}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-6 text-white/90 text-sm md:text-base">
                            <div className="flex items-center gap-2">
                                <User className="w-5 h-5" />
                                <span className="font-medium">{post.author}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Article Content */}
                <div className="container mx-auto px-4 max-w-3xl mt-16">
                    <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium mb-12 border-l-4 border-indigo-600 pl-6 italic">
                        {post.desc}
                    </p>

                    <div
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Tags / Share / Bottom actions */}
                    <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center">
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer transition-colors">SaaS</span>
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 cursor-pointer transition-colors">Business</span>
                        </div>
                        <div className="flex gap-4">
                            <button className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">Share Article</button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

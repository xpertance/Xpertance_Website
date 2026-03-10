'use client';

import { Calendar, ArrowRight, Clock } from 'lucide-react';
import Image from 'next/image';

export default function Blog() {
  const posts = [
    {
      title: 'How to improve your business efficiency with automation',
      excerpt: 'Discover the latest strategies for automating your business processes...',
      author: 'John Doe',
      date: 'Nov 15, 2024',
      readTime: '5 min read',
      category: 'Business',
      color: 'indigo'
    },
    {
      title: 'Top 10 features every modern ERP system should have',
      excerpt: 'Essential features that make enterprise systems truly effective...',
      author: 'Jane Smith',
      date: 'Nov 12, 2024',
      readTime: '7 min read',
      category: 'Technology',
      color: 'emerald'
    },
    {
      title: 'Digital transformation: A complete guide for 2024',
      excerpt: 'Navigate the digital landscape with our comprehensive guide...',
      author: 'Mike Johnson',
      date: 'Nov 10, 2024',
      readTime: '10 min read',
      category: 'Digital',
      color: 'purple'
    },
    {
      title: 'Customer success stories: Real results from real businesses',
      excerpt: 'See how our clients achieved remarkable growth and efficiency...',
      author: 'Sarah Williams',
      date: 'Nov 8, 2024',
      readTime: '6 min read',
      category: 'Case Study',
      color: 'orange'
    }
  ];

  const getCategoryColor = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-100 text-indigo-700',
      emerald: 'bg-emerald-100 text-emerald-700',
      purple: 'bg-purple-100 text-purple-700',
      orange: 'bg-orange-100 text-orange-700',
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Latest Blog Posts
              </h2>
              <p className="text-lg text-gray-600">
                Stay updated with the latest trends and insights
              </p>
            </div>
            <button className="mt-6 md:mt-0 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center gap-2">
              Visit Our Blog
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Featured Post */}
            <div className="md:col-span-2 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 h-64 md:h-auto relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className={`inline-block px-4 py-2 ${getCategoryColor('indigo')} rounded-full text-sm font-semibold`}>
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {posts[0].date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {posts[0].readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {posts[0].title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {posts[0].excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full"></div>
                      <div>
                        <div className="font-semibold text-gray-900">{posts[0].author}</div>
                        <div className="text-sm text-gray-500">Author</div>
                      </div>
                    </div>
                    
                    <button className="text-indigo-600 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Regular Posts */}
            {posts.slice(1).map((post, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <span className={`inline-block px-4 py-2 ${getCategoryColor(post.color)} rounded-full text-sm font-semibold`}>
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-sm font-medium text-gray-700">{post.author}</div>
                    <button className="text-indigo-600 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                      Read
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
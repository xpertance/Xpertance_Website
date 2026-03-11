'use client';

import { TrendingUp, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CaseStudies() {
  const caseStudies = [
    {
      metric: '+43%',
      title: 'Revenue Increase',
      description: 'ABC College saw a significant increase in operational efficiency',
      image: 'gradient-1'
    },
    {
      metric: '+27%',
      title: 'Time Saved',
      description: 'XYZ Salon reduced administrative work drastically',
      image: 'gradient-2'
    },
    {
      metric: '+90%',
      title: 'Customer Satisfaction',
      description: 'Hotel Paradise improved guest experience ratings',
      image: 'gradient-3'
    },
    {
      metric: '+81%',
      title: 'Operational Efficiency',
      description: 'Smart Retail chain streamlined their inventory management',
      image: 'gradient-4'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Case Studies
              </h2>
              <p className="text-lg text-gray-600">
                See how businesses like yours achieve success with our solutions
              </p>
            </div>
            <Link href="/case-studies" className="mt-6 md:mt-0 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center gap-2">
              View All
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Featured Large Card */}
            <div className="lg:row-span-2 bg-gradient-to-br from-amber-400 via-orange-500 to-pink-500 rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="relative h-full flex flex-col justify-between min-h-[500px]">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="text-6xl font-bold text-white mb-4">
                    +43%
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Revenue Increase
                  </h3>
                  <p className="text-white/90 text-lg mb-6">
                    ABC College implemented our ERP system and saw remarkable growth in just 6 months
                  </p>
                  <Link href="/case-studies" className="px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors font-semibold inline-flex items-center gap-2">
                    Read Case Study
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Smaller Cards */}
            {caseStudies.slice(1).map((study, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-indigo-200 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="text-4xl font-bold text-indigo-600">
                    {study.metric}
                  </div>
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {study.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {study.description}
                </p>

                <Link href="/case-studies" className="text-indigo-600 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
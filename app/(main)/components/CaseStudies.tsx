'use client';

import { TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CaseStudies() {
  const caseStudies = [
    {
      metric: 'Outcome',
      title: 'Operational Improvement',
      description: 'ABC College saw a significant increase in operational efficiency',
    },
    {
      metric: 'Outcome',
      title: 'Process Optimization',
      description: 'XYZ Salon reduced administrative work drastically',
    },
    {
      metric: 'Outcome',
      title: 'Better Guest Experience',
      description: 'Hotel Paradise improved guest experience ratings',
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Featured Case Studies
              </h2>
              <p className="text-base text-gray-600">
                See how businesses like yours achieve success with our solutions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Featured Large Card */}
            <div className="lg:row-span-2 bg-gray-50 rounded-3xl p-6 relative overflow-hidden group border border-gray-100">
              <div className="relative h-full flex flex-col justify-between min-h-[500px]">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-7 h-7 text-indigo-600" />
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="text-2xl font-semibold text-indigo-600 mb-3">
                    Operational Improvement
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Education Workflow Modernization
                  </h3>
                  <p className="text-gray-600 text-base mb-6">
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
                className="bg-white rounded-2xl p-4 border border-gray-100 hover:border-indigo-200 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-xl font-semibold text-indigo-600">
                    {study.metric}
                  </div>
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {study.title}
                </h3>
                <p className="text-gray-600 mb-4">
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
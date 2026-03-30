'use client';

import { Bell, Smartphone, Settings, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const featureCards = [
  {
    title: 'Real-time Notifications',
    description: 'Get instant updates when important operations need your attention.',
    icon: Bell,
  },
  {
    title: 'Mobile Access',
    description: 'Access dashboards and approvals from any device without workflow gaps.',
    icon: Smartphone,
  },
  {
    title: 'Smart Configuration',
    description: 'Adapt modules to your process with clean and predictable setup tools.',
    icon: Settings,
  },
  {
    title: 'Reliable Security',
    description: 'Protect business data with role-based access and secure permissions.',
    icon: Shield,
  },
];

export default function Features() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Core Features</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Track your business performance in the best way possible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featureCards.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors font-semibold"
            >
              Talk to Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import {
  GraduationCap,
  Baby,
  Scissors,
  Hotel,
  Building2,
  ShoppingCart,
  ArrowRight,
  Check,
  Sparkles,
  TrendingUp,
  Users,
  Star
} from 'lucide-react';

export default function Products() {
  const products = [
    {
      icon: GraduationCap,
      title: 'College ERP',
      description:
        'Comprehensive management system for higher education institutions with student, faculty, and administration modules.',
      color: 'indigo',
      features: ['Student Management', 'Attendance Tracking', 'Exam Management', 'Fee Collection'],
      stats: { value: '500+', label: 'Institutions' },
      badge: 'Most Popular',
      url: 'https://erp-template-six.vercel.app/',
    },
    {
      icon: Baby,
      title: 'Pre-Primary Management',
      description:
        'Specialized solution for kindergarten and pre-school management with parent engagement features.',
      color: 'pink',
      features: ['Child Progress Tracking', 'Parent Communication', 'Activity Planning', 'Health Records'],
      stats: { value: '1000+', label: 'Schools' },
      badge: 'Best for Parents',
      url: 'https://xpertance-pre-primary.vercel.app',
    },
    {
      icon: Scissors,
      title: 'Salon Management',
      description:
        'Complete salon and spa management with appointment booking, billing, and inventory control.',
      color: 'purple',
      features: ['Appointment Booking', 'Staff Management', 'Inventory Control', 'Customer Database'],
      stats: { value: '2.5K+', label: 'Salons' },
      badge: 'Trending',
      url: 'https://trimsetgo.in',
    },
    {
      icon: Hotel,
      title: 'Hotel Management',
      description:
        'End-to-end hotel operations management including reservations, housekeeping, and billing.',
      color: 'emerald',
      features: ['Room Booking', 'POS Integration', 'Housekeeping', 'Revenue Management'],
      stats: { value: '800+', label: 'Hotels' },
      badge: 'Enterprise',
      url: 'https://qreats.in',
    },
    // {
    //   icon: Building2,
    //   title: 'Business ERP',
    //   description:
    //     'Scalable enterprise resource planning for small to medium businesses across industries.',
    //   color: 'blue',
    //   features: ['Inventory Management', 'Accounting', 'HR Management', 'Reports & Analytics'],
    //   stats: { value: '3K+', label: 'Businesses' },
    //   badge: 'All-in-One',
    //   url: '#',
    // },
    {
      icon: ShoppingCart,
      title: 'Retail POS',
      description:
        'Modern point of sale system for retail stores with real-time inventory and sales tracking.',
      color: 'orange',
      features: ['Quick Billing', 'Inventory Sync', 'Customer Loyalty', 'Multi-Store Support'],
      stats: { value: '1.5K+', label: 'Stores' },
      badge: 'Fast Setup',
      url: 'https://xpertance-retail-pos.vercel.app/',
    },//sample change
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, any> = {
      indigo: {
        bg: 'bg-indigo-50',
        icon: 'text-indigo-600',
        gradient: 'from-indigo-500 to-purple-500',
        badge: 'bg-indigo-100 text-indigo-700',
      },
      pink: {
        bg: 'bg-pink-50',
        icon: 'text-pink-600',
        gradient: 'from-pink-500 to-rose-500',
        badge: 'bg-pink-100 text-pink-700',
      },
      purple: {
        bg: 'bg-purple-50',
        icon: 'text-purple-600',
        gradient: 'from-purple-500 to-pink-500',
        badge: 'bg-purple-100 text-purple-700',
      },
      emerald: {
        bg: 'bg-emerald-50',
        icon: 'text-emerald-600',
        gradient: 'from-emerald-500 to-teal-500',
        badge: 'bg-emerald-100 text-emerald-700',
      },
      blue: {
        bg: 'bg-blue-50',
        icon: 'text-blue-600',
        gradient: 'from-blue-500 to-cyan-500',
        badge: 'bg-blue-100 text-blue-700',
      },
      orange: {
        bg: 'bg-orange-50',
        icon: 'text-orange-600',
        gradient: 'from-orange-500 to-amber-500',
        badge: 'bg-orange-100 text-orange-700',
      },
    };
    return colors[color];
  };

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Our Products
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Track your business performance<br />
            on the <span className="text-indigo-600">best way possible</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product) => {
            const Icon = product.icon;
            const colors = getColorClasses(product.color);

            return (
              <div key={product.title} className="group bg-white rounded-3xl p-8 border shadow-lg hover:shadow-2xl transition">
                <span className={`inline-flex items-center gap-1 ${colors.badge} px-3 py-1 rounded-full text-xs font-bold mb-4`}>
                  <Star className="w-3 h-3 fill-current" />
                  {product.badge}
                </span>

                <div className={`w-16 h-16 bg-gradient-to-br ${colors.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-black">{product.title}</h3>
                <p className="text-gray-600 mb-6">{product.description}</p>

                <ul className="space-y-3 mb-6">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-black">
                      <Check className={`w-4 h-4 ${colors.icon}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className={`${colors.bg} p-4 rounded-xl mb-6`}>
                  <div className={`text-2xl font-bold ${colors.icon} `}>{product.stats.value}</div>
                  <div className="text-sm text-gray-600">{product.stats.label}</div>
                </div>

                <Link
                  href={product.url}
                  target="_blank"
                  className={`w-full inline-flex items-center justify-center gap-2 py-4 bg-gradient-to-r ${colors.gradient} text-white rounded-xl font-semibold hover:scale-105 transition`}
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

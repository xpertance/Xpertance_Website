'use client';

import Link from 'next/link';
import {
  GraduationCap,
  Baby,
  Scissors,
  Hotel,
  ShoppingCart,
  Users,
  ArrowRight,
  Check,
  Sparkles,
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
      badge: 'Enterprise',
      url: 'https://qreats.in',
    },
    {
      icon: ShoppingCart,
      title: 'Retail POS',
      description:
        'Modern point of sale system for retail stores with real-time inventory and sales tracking.',
      color: 'orange',
      features: ['Quick Billing', 'Inventory Sync', 'Customer Loyalty', 'Multi-Store Support'],
      badge: 'Fast Setup',
      url: 'https://xpertance-retail-pos.vercel.app/',
    },
    {
      icon: Users,
      title: 'HR Management System',
      description:
        'Complete HR and payroll management solution for businesses including employee records, payroll automation, attendance tracking, and performance insights.',
      color: 'blue',
      features: ['Employee Management', 'Payroll Automation', 'Attendance Tracking', 'Performance Analytics'],
      badge: 'All-in-One',
      url: 'https://hr-payroll-smoky.vercel.app/',
      ctaText: 'Explore HR Management',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; icon: string; gradient: string; badge: string }> = {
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
    <section id="products" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Our Products
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Track your business performance in the best way possible.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {products.map((product) => {
            const Icon = product.icon;
            const colors = getColorClasses(product.color);

            return (
              <div key={product.title} className="group bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition">
                <span className={`inline-flex items-center gap-1 ${colors.badge} px-3 py-1 rounded-full text-xs font-bold mb-4`}>
                  <Star className="w-3 h-3 fill-current" />
                  {product.badge}
                </span>

                <div className={`w-14 h-14 bg-linear-to-br ${colors.gradient} rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-black">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>

                <ul className="space-y-2 mb-4">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-black">
                      <Check className={`w-4 h-4 ${colors.icon}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={product.url}
                  target="_blank"
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 bg-linear-to-r ${colors.gradient} text-white rounded-xl font-semibold hover:scale-105 transition`}
                >
                  {product.ctaText || 'Learn More'}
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

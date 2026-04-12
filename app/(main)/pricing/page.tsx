'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Check, Sparkles, GraduationCap, Baby, Scissors, Hotel, ShoppingCart, Users, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  const products = [
    {
      title: 'College ERP',
      icon: GraduationCap,
      color: 'indigo',
      gradient: 'from-indigo-500 to-purple-500',
      plans: [
        { name: 'Starter', price: '₹4,999', period: '/mo', features: ['Up to 200 Students', 'Attendance System', 'Basic Reports'] },
        { name: 'Professional', price: '₹12,499', period: '/mo', features: ['Unlimited Students', 'Fee Management', 'Exam Portal'], popular: true },
        { name: 'Enterprise', price: 'Contact', period: '', features: ['Multi-Campus', 'Custom API', 'Priority Support'] },
      ]
    },
    {
      title: 'Pre-Primary ERP',
      icon: Baby,
      color: 'pink',
      gradient: 'from-pink-500 to-rose-500',
      plans: [
        { name: 'Starter', price: '₹2,999', period: '/mo', features: ['Up to 50 Kids', 'Parent App', 'Daily Activity'] },
        { name: 'Advanced', price: '₹7,499', period: '/mo', features: ['Unlimited Kids', 'Progress Tracking', 'Fee Reminders'], popular: true },
        { name: 'Custom', price: 'Contact', period: '', features: ['Franchise Support', 'White-label App', 'Training'] },
      ]
    },
    {
      title: 'Salon Management',
      icon: Scissors,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      plans: [
        { name: 'Basic', price: '₹1,999', period: '/mo', features: ['Appoint Booking', 'Cloud Billing', 'Customer CRM'] },
        { name: 'Growth', price: '₹4,999', period: '/mo', features: ['Staff Commission', 'Inventory Tracking', 'SMS Marketing'], popular: true },
        { name: 'Pro', price: 'Contact', period: '', features: ['Multi-outlet', 'Loyalty Program', 'Dedicated Support'] },
      ]
    },
    {
      title: 'Hotel Management',
      icon: Hotel,
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-500',
      plans: [
        { name: 'Lite', price: '₹3,499', period: '/mo', features: ['Front Desk', 'Housekeeping', 'Lite POS'] },
        { name: 'Premium', price: '₹8,999', period: '/mo', features: ['OTA Integration', 'Channel Manager', 'Analytics'], popular: true },
        { name: 'Ultimate', price: 'Contact', period: '', features: ['Corporate Booking', 'Resto-Bar POS', 'Voucher System'] },
      ]
    },
    {
      title: 'Retail POS',
      icon: ShoppingCart,
      color: 'orange',
      gradient: 'from-orange-500 to-amber-500',
      plans: [
        { name: 'Standard', price: '₹1,499', period: '/mo', features: ['Fast Billing', 'GST Ready', 'Stock Alerts'] },
        { name: 'Business', price: '₹3,999', period: '/mo', features: ['Barcode Creator', 'Purchase Management', 'WhatsApp Alerts'], popular: true },
        { name: 'Power', price: 'Contact', period: '', features: ['E-commerce Sync', 'Warehouse Management', 'Tally Export'] },
      ]
    },
    {
      title: 'HR Management',
      icon: Users,
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      plans: [
        { name: 'Essence', price: '₹2,499', period: '/mo', features: ['Employee Portal', 'Leave Management', 'App Attendance'] },
        { name: 'Complete', price: '₹6,999', period: '/mo', features: ['Payroll Engine', 'Compliance Check', 'Performance'], popular: true },
        { name: 'Strategic', price: 'Contact', period: '', features: ['Recruitment Tool', 'Custom Workflow', 'Advanced HR Dash'] },
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Pricing Hero */}
      <section className="py-16 bg-linear-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            Simple Transparent Pricing
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Choose the right plan for your business</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Scale your operations with our flexible pricing models designed for every stage of growth.
          </p>
        </div>
      </section>

      {/* Product-wise Sections */}
      {products.map((product, idx) => (
        <section key={product.title} className={`py-12 ${idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-4 mb-10">
                <div className={`w-12 h-12 bg-linear-to-br ${product.gradient} rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200`}>
                  <product.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{product.title} Pricing</h2>
                  <p className="text-gray-600">Tailored solutions for {product.title.toLowerCase()}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {product.plans.map((plan) => (
                  <div 
                    key={plan.name} 
                    className={`relative bg-white rounded-2xl p-6 border ${plan.popular ? 'border-indigo-200 shadow-xl scale-105 z-10' : 'border-gray-100 shadow-sm'} transition-all hover:shadow-md`}
                  >
                    {plan.popular && (
                      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-linear-to-r ${product.gradient} text-white text-xs font-bold rounded-full`}>
                        Most Popular
                      </div>
                    )}
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-500 text-sm">{plan.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                          <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-indigo-600' : 'text-gray-400'}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                        plan.popular 
                          ? `bg-linear-to-r ${product.gradient} text-white hover:scale-105` 
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {plan.price === 'Contact' ? 'Contact Sales' : 'Get Started'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-gray-900 rounded-3xl p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Not sure which plan is right for you?</h2>
              <p className="text-gray-300 mb-8">Talk to our product experts and get a personalized quote for your unique requirements.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/contact" className="px-8 py-4 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-100 transition">
                  Contact Sales
                </Link>
                <Link href="/about" className="px-8 py-4 bg-gray-800 text-white rounded-xl font-bold border border-gray-700 hover:bg-gray-750 transition">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

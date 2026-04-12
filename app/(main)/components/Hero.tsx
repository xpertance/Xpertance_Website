'use client';

import { ArrowRight, GraduationCap, Hotel, Building2, ShoppingCart, TrendingUp, Zap } from 'lucide-react';
import Navbar from './Navbar';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-white min-h-screen flex flex-col">
      <Navbar />
      {/* Hero Content */}
      <div className="container mx-auto px-4 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full max-w-5xl mx-auto py-10">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-semibold text-indigo-600 tracking-wider uppercase">
                #1 BUSINESS MANAGEMENT SOLUTIONS
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Smarter Management<br />
              Bigger <span className="text-indigo-600 italic">Impacts</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              TechSolutions gives you tools to engage, and convert without the chaos.
              From automated operations to real-time insights across education, hospitality, and retail.
            </p>

            <div className="flex items-center">
              <Link href="/contact" className="px-6 py-3 text-gray-700 hover:text-gray-900 font-semibold flex items-center gap-2 group border border-gray-200 rounded-lg hover:border-gray-300">
                Book a Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 max-w-xl">
              <p className="text-sm text-gray-600">
                Trusted by growing businesses across multiple industries.
              </p>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            {/* Main Dashboard Card */}
            <div className="relative bg-gray-50 rounded-3xl p-6 shadow-xl">
              {/* Top Card - Creating Management Module */}
              <div className="bg-white rounded-2xl p-4 mb-4 shadow-md relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-sm"></div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-2xl"></div>
                  <div>
                    <div className="text-sm text-gray-700 mb-1">Building your management workspace</div>
                    <div className="text-xs text-gray-500">Live setup in progress</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Active Users Card */}
                <div className="bg-white rounded-2xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Performance Overview</span>
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold">
                      <TrendingUp className="w-3 h-3" />
                      Live
                    </div>
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">Operational health is on track</div>
                  <div className="text-xs text-gray-500">Monitor updates from a single dashboard</div>
                </div>

                {/* Performance Analytics Card */}
                <div className="bg-white rounded-2xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Performance</span>
                    <span className="text-xs font-medium text-indigo-600">Updated now</span>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-sm text-gray-600">Track your business performance in the best way possible.</p>
                  </div>
                </div>
              </div>

              {/* Floating AI Integrated Badge */}
              <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <Zap className="w-4 h-4 fill-white" />
                <span className="text-sm font-semibold">AI Integrated</span>
              </div>
            </div>

            {/* Floating Icons on the Right */}
            <div className="hidden xl:flex absolute -right-12 top-0 flex-col gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow cursor-pointer">
                <GraduationCap className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow cursor-pointer">
                <Building2 className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow cursor-pointer">
                <Hotel className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow cursor-pointer">
                <Zap className="w-6 h-6 text-indigo-600" />
              </div>
            </div>

            {/* Floating Payment Icon */}
            <div className="hidden lg:flex absolute -bottom-8 -right-8 w-20 h-20 bg-indigo-600 rounded-full shadow-xl items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
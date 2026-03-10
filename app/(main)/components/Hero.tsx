'use client';

import { ArrowRight,ChevronDown, Star, GraduationCap, Hotel, Scissors, Baby, Building2, ShoppingCart, TrendingUp, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-white min-h-screen flex flex-col">
      {/* Navigation */}
           <nav className="container mx-auto px-4 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold text-gray-900">Xpertance</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {/* Products Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium">
              Products
              <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
            </button>

            {/* Dropdown */}
            <div className="absolute left-0 top-full mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="p-4 space-y-4">

                {/* ERP */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                    ERP Solutions
                  </p>
                  <a href="https://erp-template-six.vercel.app/" target="_blank"
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 transition">
                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm font-medium text-gray-700">College ERP</span>
                  </a>

                  <a href="https://xpertance-pre-primary.vercel.app" target="_blank"
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 transition">
                    <Baby className="w-5 h-5 text-pink-600" />
                    <span className="text-sm font-medium text-gray-700">Pre-Primary ERP</span>
                  </a>
                </div>

                <div className="border-t border-gray-100"></div>

                {/* Salon */}
                <a href="https://trimsetgo.in" target="_blank"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-50 transition">
                  <Scissors className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">Salon Management</span>
                </a>

                {/* Restaurant / Hotel */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                    Restaurant Management
                  </p>
                  <a href="https://qreats.in" target="_blank"
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-emerald-50 transition">
                    <Hotel className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-medium text-gray-700">Hotel Management</span>
                  </a>
                </div>

                <div className="border-t border-gray-100"></div>

                {/* POS */}
                <a href="https://xpertance-retail-pos.vercel.app/" target="_blank"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-orange-50 transition">
                  <ShoppingCart className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium text-gray-700">Retail POS</span>
                </a>

              </div>
            </div>
          </div>

          <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">
            Pricing
          </a>
          <a href="#resources" className="text-gray-600 hover:text-gray-900 transition">
            Resources
          </a>
          <a href="#about" className="text-gray-600 hover:text-gray-900 transition">
            About Us
          </a>
          <a href="#contact" className="text-gray-600 hover:text-gray-900 transition">
            Contact
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 text-gray-700 hover:text-gray-900 font-medium">
            Log In
          </button>
          <button className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition font-medium shadow-lg">
            Sign Up
          </button>
        </div>
      </nav>
      {/* Hero Content */}
      <div className="container mx-auto px-4 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto py-12">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <span className="text-sm font-semibold text-indigo-600 tracking-wider uppercase">
                #1 BUSINESS MANAGEMENT SOLUTIONS
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Smarter Management<br />
              Bigger <span className="text-indigo-600 italic">Impacts</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              TechSolutions gives you tools to engage, and convert without the chaos. 
              From automated operations to real-time insights across education, hospitality, and retail.
            </p>

            <div className="flex items-center gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/30">
                Get Started
              </button>
              <button className="px-8 py-4 text-gray-700 hover:text-gray-900 font-semibold flex items-center gap-2 group">
                Book a Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 border-2 border-white"></div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </div>
                <span className="text-gray-900 font-semibold">4.8</span>
                <span className="text-gray-500">(150K)</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            {/* Main Dashboard Card */}
            <div className="relative bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 shadow-2xl">
              {/* Top Card - Creating Management Module */}
              <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-sm"></div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl"></div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">📊 Creating Management Module...</div>
                    <div className="text-xs text-gray-400">In progress</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Active Users Card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Active Users</span>
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold">
                      <TrendingUp className="w-3 h-3" />
                      +18.6%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">125,536</div>
                  <div className="text-xs text-gray-400">Since last week</div>
                </div>

                {/* Performance Analytics Card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Performance</span>
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-semibold">
                      <TrendingUp className="w-3 h-3" />
                      +20%
                    </div>
                  </div>
                  <div className="relative w-24 h-24 mx-auto">
                    <svg className="transform -rotate-90 w-24 h-24">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="#f3f4f6"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 40 * 0.8} ${2 * Math.PI * 40}`}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4f46e5" />
                          <stop offset="100%" stopColor="#9333ea" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-gray-900">80%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating AI Integrated Badge */}
              <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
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
            <div className="hidden lg:block absolute -bottom-8 -right-8 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full shadow-xl flex items-center justify-center">
              <ShoppingCart className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Trusted by Companies */}
      <div className="container mx-auto px-4 py-12 border-t border-gray-100">
        <p className="text-center text-sm text-gray-500 mb-8">Trusted by top companies</p>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
          <div className="text-2xl font-bold text-gray-400">loom</div>
          <div className="text-2xl font-bold text-gray-400">mailchimp</div>
          <div className="text-2xl font-bold text-gray-400">Notion</div>
          <div className="text-2xl font-bold text-gray-400">stripe</div>
        </div>
      </div>
    </section>
  );
}
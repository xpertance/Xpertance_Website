'use client';

import Link from 'next/link';
import { ChevronDown, GraduationCap, Hotel, Scissors, Baby, ShoppingCart, Users } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="container mx-auto px-4 py-6 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold text-gray-900">Xpertance</span>
        </Link>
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
                <a href="https://erp-template-six.vercel.app/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 transition">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-medium text-gray-700">College ERP</span>
                </a>

                <a href="https://xpertance-pre-primary.vercel.app" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 transition">
                  <Baby className="w-5 h-5 text-pink-600" />
                  <span className="text-sm font-medium text-gray-700">Pre-Primary ERP</span>
                </a>
              </div>

              <div className="border-t border-gray-100"></div>

              {/* Salon */}
              <a href="https://trimsetgo.in" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-50 transition">
                <Scissors className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Salon Management</span>
              </a>

              {/* Restaurant / Hotel */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                  Restaurant Management
                </p>
                <a href="https://qreats.in" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-emerald-50 transition">
                  <Hotel className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm font-medium text-gray-700">Hotel Management</span>
                </a>
              </div>

              <div className="border-t border-gray-100"></div>

              {/* POS */}
              <a href="https://xpertance-retail-pos.vercel.app/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-orange-50 transition">
                <ShoppingCart className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-700">Retail POS</span>
              </a>

              <div className="border-t border-gray-100"></div>

              {/* HR Management - NEW SECTION */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">
                  HR Management
                </p>
                <a href="https://hr-payroll-smoky.vercel.app/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">HR Management System</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        <Link href="/pricing" className="text-gray-600 hover:text-gray-900 transition font-medium">
          Pricing
        </Link>

        {/* Resources Dropdown */}
        <div className="relative group">
          <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900 font-medium">
            Resources
            <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
          </button>

          {/* Dropdown */}
          <div className="absolute left-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <div className="p-3">
              <Link href="/blog" className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-50 transition">
                <span className="text-sm font-medium text-gray-700">Blog Articles</span>
              </Link>
            </div>
          </div>
        </div>
        <Link href="/about" className="text-gray-600 hover:text-gray-900 transition font-medium">
          About Us
        </Link>
        <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition font-medium">
          Contact
        </Link>
      </div>

    </nav>
  );
}

'use client';

import { ArrowRight, GraduationCap, Hotel, Building2, ShoppingCart, TrendingUp, Zap, Settings } from 'lucide-react';
import Navbar from './Navbar';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-white pb-12 overflow-hidden flex flex-col">
      <Navbar />
      
      {/* Hero Content */}
      <div className="container mx-auto px-4 flex-1 flex items-center pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-5xl mx-auto">
          
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
              <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase">
                #1 Business Management Platform
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
              Manage Your Business <span className="text-indigo-600">Smarter.</span><br /> 
              Scale Faster.
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              Streamline operations, track performance, and grow your business with powerful management tools designed for education, retail, hospitality, and more.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link href="/signup" className="px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:scale-105 transition-all shadow-lg shadow-indigo-200 text-center">
                Get Started
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-100 rounded-xl font-bold hover:bg-gray-50 transition-all text-center flex items-center justify-center gap-2 group">
                Book a Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-gray-500">
                Helping businesses streamline operations across <span className="text-gray-900 font-bold">education, retail, hospitality, and HR.</span>
              </p>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative lg:ml-auto lg:translate-x-8 animate-float-slow">
            <div className="relative bg-gray-50 rounded-[2.5rem] p-4 shadow-2xl border border-white scale-110">
              {/* Main App Content Mockup */}
              <div className="bg-white rounded-[1.8rem] p-5 shadow-sm overflow-hidden min-h-[320px]">
                {/* Header Profile */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <div className="w-5 h-5 bg-white rounded-md"></div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-900">Workspace</div>
                      <div className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">Live Setup</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                    <Settings className="w-4 h-4 text-gray-400" />
                  </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-50">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-indigo-600" />
                      <span className="text-[10px] font-bold text-indigo-600 uppercase">Growth</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">+24%</div>
                    <div className="text-[10px] text-gray-500">Vs last month</div>
                  </div>
                  <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-50">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-emerald-600" />
                      <span className="text-[10px] font-bold text-emerald-600 uppercase">Status</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">Optimal</div>
                    <div className="text-[10px] text-gray-500">Operational health</div>
                  </div>
                </div>

                {/* Progress Card */}
                <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-700">Automation Health</span>
                    <span className="text-xs font-bold text-indigo-600">88%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-[88%] rounded-full shadow-[0_0_8px_rgba(79,70,229,0.4)]"></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Background Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 blur-[100px] rounded-full"></div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float 4s ease-in-out infinite 2s;
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeIn 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>
    </section>
  );
}
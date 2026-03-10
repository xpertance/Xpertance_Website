'use client';

import { MessageSquare, TrendingUp, Shield, Zap, Users, BarChart3, Bell, Smartphone, Settings, Check, Sparkles, ArrowRight, Target, Rocket, LineChart } from 'lucide-react';

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-indigo-50/30 to-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Feature 1: Quick Response */}
        <div className="max-w-6xl mx-auto mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 px-5 py-2.5 rounded-full text-sm font-bold shadow-sm">
                <MessageSquare className="w-4 h-4" />
                Quick Response
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Receive <span className="text-indigo-600">quick stats</span><br />
                from anywhere
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Get real-time insights and notifications about your business performance. 
                Stay connected with your team and make informed decisions on the go.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Bell className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-gray-900 mb-1">Real-time Notifications</div>
                    <div className="text-gray-600 leading-relaxed">Get instant updates on important events and never miss critical business moments</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-gray-900 mb-1">Mobile Access</div>
                    <div className="text-gray-600 leading-relaxed">Access your dashboard from any device, anywhere, anytime with seamless sync</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-gray-900 mb-1">Smart Alerts</div>
                    <div className="text-gray-600 leading-relaxed">Customizable alerts for critical metrics that matter most to your business</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative lg:ml-8">
              <div className="relative bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold text-gray-900">Live Updates</h3>
                    <span className="flex items-center gap-2 text-sm text-indigo-600 font-semibold cursor-pointer hover:text-indigo-700 transition-colors">
                      View All
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { icon: '🎯', title: 'New Sale Completed', time: '2 min ago', color: 'from-green-500 to-emerald-500' },
                      { icon: '📊', title: 'Monthly Report Ready', time: '15 min ago', color: 'from-blue-500 to-cyan-500' },
                      { icon: '👥', title: 'Team Member Joined', time: '1 hour ago', color: 'from-purple-500 to-pink-500' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl hover:shadow-md transition-all duration-300 cursor-pointer group">
                        <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                          {item.icon}
                        </div>
                        <div className="flex-1">
                          <div className="text-base font-bold text-gray-900">{item.title}</div>
                          <div className="text-sm text-gray-500">{item.time}</div>
                        </div>
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold">Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Ideas to Product */}
        <div className="max-w-6xl mx-auto mb-32">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-5 py-2.5 rounded-full text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              Core Features
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Push your ideas to <span className="text-indigo-600">product</span> with ease
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your vision into reality with our powerful suite of tools and features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="group">
              <div className="bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  Accelerating Recurring Revenue
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Boost your recurring revenue with automated billing and subscription management that scales with your business
                </p>
                <div className="flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-emerald-200 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                  Eliminating Manual Data Entry
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Automate data entry and reduce manual work with intelligent automation and smart workflows
                </p>
                <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-purple-200 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 h-full">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  Establishing Efficiency Automatically
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Streamline workflows and improve productivity with smart automation and AI-powered insights
                </p>
                <div className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center gap-3">
              Explore All Features
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Feature 3: Business Growth */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between p-5 bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 border-orange-200">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Target className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-lg text-gray-900">Marketing</div>
                          <div className="text-sm text-gray-600">Campaign Performance</div>
                        </div>
                      </div>
                      <BarChart3 className="w-6 h-6 text-orange-600" />
                    </div>
                    
                    <div className="flex items-center justify-between p-5 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 border-blue-200">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Rocket className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-lg text-gray-900">Development</div>
                          <div className="text-sm text-gray-600">Sprint Progress</div>
                        </div>
                      </div>
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    
                    <div className="flex items-center justify-between p-5 bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 border-purple-200">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <LineChart className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-lg text-gray-900">Sales</div>
                          <div className="text-sm text-gray-600">Revenue Tracking</div>
                        </div>
                      </div>
                      <TrendingUp className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </div>
                
                {/* Floating Stats Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border-2 border-gray-100">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">98%</div>
                  <div className="text-sm text-gray-600 font-medium">Satisfaction Rate</div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 px-5 py-2.5 rounded-full text-sm font-bold shadow-sm">
                <TrendingUp className="w-4 h-4" />
                Business Growth
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Track every aspect of your<br />
                <span className="text-indigo-600">company growth</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Track every aspect of your business growth with comprehensive analytics and reporting. 
                Make data-driven decisions to scale your operations effectively.
              </p>
              
              <div className="space-y-4">
                {[
                  'Comprehensive Analytics Dashboard',
                  'Real-time Performance Metrics',
                  'Custom Reports & Insights',
                  'Predictive Analytics & Forecasting'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              
              <button className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center gap-3">
                Explore Features
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { UserPlus, Settings, BarChart3, CheckCircle2, ArrowRight, Sparkles, Play, Zap } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Sign Up',
      description: 'Create your account in minutes and choose the products that fit your business needs.',
      color: 'indigo',
      gradient: 'from-indigo-500 to-purple-500',
      time: '2 min'
    },
    {
      icon: Settings,
      title: 'Customize',
      description: 'Configure your dashboard and settings according to your business requirements.',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      time: '5 min'
    },
    {
      icon: BarChart3,
      title: 'Track & Analyze',
      description: 'Monitor your business metrics in real-time with comprehensive analytics.',
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-500',
      time: 'Instant'
    },
    {
      icon: CheckCircle2,
      title: 'Grow & Scale',
      description: 'Use insights to make data-driven decisions and scale your business efficiently.',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      time: 'Ongoing'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; icon: string; text: string }> = {
      indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', icon: 'text-indigo-600', text: 'text-indigo-600' },
      purple: { bg: 'bg-purple-50', border: 'border-purple-200', icon: 'text-purple-600', text: 'text-purple-600' },
      emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: 'text-emerald-600', text: 'text-emerald-600' },
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600', text: 'text-blue-600' },
    };
    return colors[color];
  };

  return (
    <section className="py-24 bg-gradient-to-b from-indigo-50 via-purple-50/30 to-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-20 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-5 py-2.5 rounded-full text-sm font-bold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            Simple Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How it <span className="text-indigo-600">Works</span>?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Get started in four simple steps and transform your business operations
          </p>
        </div>

        {/* Steps Grid */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = getColorClasses(step.color);
              
              return (
                <div key={step.title} className="relative group">
                  <div className="bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-indigo-200 transition-all duration-500 h-full hover:shadow-2xl transform hover:-translate-y-3">
                    <div className="flex flex-col items-center text-center">
                      {/* Icon with Gradient Background */}
                      <div className="relative mb-6">
                        <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-3xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                        {/* Step Number Badge */}
                        <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                          {index + 1}
                        </div>
                        {/* Decorative Dot */}
                        <div className={`absolute -bottom-2 -left-2 w-6 h-6 ${colors.bg} rounded-full flex items-center justify-center`}>
                          <div className={`w-3 h-3 bg-gradient-to-br ${step.gradient} rounded-full`}></div>
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                        {step.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {step.description}
                      </p>

                      {/* Time Badge */}
                      <div className={`inline-flex items-center gap-2 ${colors.bg} ${colors.text} px-4 py-2 rounded-full text-sm font-bold`}>
                        <Zap className="w-4 h-4" />
                        {step.time}
                      </div>
                    </div>
                  </div>
                  
                  {/* Animated Connector Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-14 -right-4 items-center justify-center z-10">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 relative">
                        <ArrowRight className="absolute -right-1 -top-2 w-5 h-5 text-indigo-400" />
                      </div>
                    </div>
                  )}

                  {/* Glow Effect on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-3xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-12 relative overflow-hidden shadow-2xl">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl"></div>
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Play className="w-4 h-4" />
                Ready to Start?
              </div>
              
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Start your journey in minutes
              </h3>
              <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of businesses already using our platform. No credit card required for trial.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <button className="px-10 py-5 bg-white text-indigo-600 rounded-xl hover:bg-gray-50 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 inline-flex items-center gap-3">
                  Get Started Now
                  <ArrowRight className="w-6 h-6" />
                </button>
                <button className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl hover:bg-white/20 transition-all font-bold text-lg inline-flex items-center gap-3">
                  <Play className="w-6 h-6" />
                  Watch Demo
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">14-day free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10K+', label: 'Active Users' },
              { value: '99.9%', label: 'Uptime' },
              { value: '24/7', label: 'Support' },
              { value: '4.9★', label: 'Rating' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                  <div className="text-3xl lg:text-4xl font-bold text-indigo-600 mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
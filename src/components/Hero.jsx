import React from 'react';
import { ArrowRight, ChevronDown, Database } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Tech Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-20 h-20 border border-blue-400/30 rounded-lg rotate-45 animate-spin-slow"></div>
        </div>
        <div className="absolute top-3/4 right-1/4 transform translate-x-1/2 translate-y-1/2">
          <div className="w-16 h-16 border border-purple-400/30 rounded-full animate-bounce"></div>
        </div>
        <div className="absolute top-1/2 right-1/3">
          <div className="w-12 h-12 border border-cyan-400/30 rounded-lg animate-pulse"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              {/* Badge */}
              <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm">
                <span className="text-blue-300 text-sm font-medium">ENTERPRISE SOLUTIONS</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                ...BUILT FOR THE
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  FUTURE
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                Bandy & Moot's enterprise solutions are designed by experts for 
                businesses seeking digital transformation, innovation, and competitive advantage.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center">
                EXPLORE SOLUTIONS
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                WATCH DEMO
              </button>
            </div>

            {/* Stats */}
            <div className="flex space-x-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-blue-400">100+</div>
                <div className="text-gray-400 text-sm">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">50+</div>
                <div className="text-gray-400 text-sm">Enterprise Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">99%</div>
                <div className="text-gray-400 text-sm">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Card */}
              <div className="w-full h-96 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl backdrop-blur-sm border border-white/10 p-8 transform rotate-6 hover:rotate-3 transition-transform duration-500">
                <div className="h-full bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <Database className="mx-auto mb-4" size={48} />
                    <h3 className="text-2xl font-bold mb-2">SAP Solutions</h3>
                    <p className="text-blue-200">Enterprise-grade systems</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Cards */}
            <div className="absolute top-8 right-8 w-64 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl backdrop-blur-sm border border-white/10 -rotate-12"></div>
            <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl backdrop-blur-sm border border-white/10 rotate-12"></div>
            
            {/* Floating Elements */}
            <div className="absolute top-16 left-8 w-8 h-8 bg-yellow-400/20 rounded-full animate-ping"></div>
            <div className="absolute bottom-16 right-16 w-6 h-6 bg-green-400/20 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown size={24} />
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
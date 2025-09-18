import React from 'react';
import { Database, Zap, BarChart3, Smartphone, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import CaseStudies from './CaseStudies';
import ServiceCard from '../components/ServiceCard';


const Home = ({ setCurrentPage }) => {
  // Three-Card CTA Section Component
  const CTASection = () => {
    const cards = [
      {
        title: "THE TECH THAT DRIVES SUCCESS",
        subtitle: "SAP SOLUTIONS",
        description: "Enterprise-grade SAP implementations",
        buttonText: "EXPLORE",
        gradient: "from-teal-500 to-cyan-600",
        image: "bg-gradient-to-br from-teal-400/20 to-cyan-500/20"
      },
      {
        title: "FREE CONSULTATION",
        subtitle: "ALL DEVELOPMENT SERVICES",
        description: "Web, Mobile & Custom Solutions",
        buttonText: "GET QUOTE",
        gradient: "from-orange-500 to-red-500",
        image: "bg-gradient-to-br from-orange-400/20 to-red-500/20"
      },
      {
        title: "WINTER SALE 20% OFF",
        subtitle: "DATA ANALYTICS",
        description: "Transform your data into insights",
        buttonText: "START NOW",
        gradient: "from-blue-500 to-purple-600",
        image: "bg-gradient-to-br from-blue-400/20 to-purple-500/20"
      }
    ];

    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <div key={index} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-8 text-white group hover:scale-105 transition-all duration-500 cursor-pointer min-h-80`}>
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold mb-2 opacity-90">{card.title}</h3>
                    <h2 className="text-2xl font-black mb-4">{card.subtitle}</h2>
                    <p className="text-white/90 mb-6">{card.description}</p>
                  </div>
                  
                  <button 
                    onClick={() => setCurrentPage('services')}
                    className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-bold hover:bg-white/30 transition-all duration-300 self-start"
                  >
                    {card.buttonText}
                  </button>
                </div>

                {/* Background Design */}
                <div className={`absolute top-8 right-8 w-32 h-32 ${card.image} rounded-2xl opacity-50`}></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-white/20 rounded-full"></div>
                <div className="absolute top-1/2 -left-8 w-16 h-16 border-2 border-white/20 rounded-lg rotate-45"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Services data
  const services = [
    {
      title: "SAP ABAP",
      description: "Advanced Business Application Programming for enterprise solutions with cutting-edge development practices.",
      features: ["Custom Development", "Performance Optimization", "Integration Solutions", "Legacy Modernization"],
      icon: <Database className="text-white" size={24} />,
      color: "from-blue-600 to-blue-800"
    },
    {
      title: "IoT Solutions",
      description: "Internet of Things implementations for smart business operations and real-time monitoring capabilities.",
      features: ["Sensor Networks", "Real-time Analytics", "Cloud Integration", "Predictive Maintenance"],
      icon: <Zap className="text-white" size={24} />,
      color: "from-purple-600 to-purple-800"
    },
    {
      title: "Data Analytics",
      description: "Transform raw data into actionable business insights with advanced analytics and machine learning.",
      features: ["Business Intelligence", "Predictive Models", "Custom Dashboards", "Real-time Reporting"],
      icon: <BarChart3 className="text-white" size={24} />,
      color: "from-cyan-600 to-cyan-800"
    },
    {
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications built with modern frameworks and best practices.",
      features: ["Native iOS/Android", "React Native", "Flutter", "API Integration"],
      icon: <Smartphone className="text-white" size={24} />,
      color: "from-green-600 to-green-800"
    }
  ];

  const handleServiceLearnMore = (serviceTitle) => {
    console.log(`Learn more about ${serviceTitle}`);
    setCurrentPage('services');
  };

  return (
    <div className="overflow-hidden" id='home'>
      {/* Hero Section */}
        <Hero/>

      {/* CTA Section */}
      <CaseStudies/>
      
      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              ENTERPRISE <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">SOLUTIONS</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge technology solutions designed to transform your business and drive innovation
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index} 
                {...service} 
                onLearnMore={() => handleServiceLearnMore(service.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Bandy & Moot?</h2>
              <p className="text-xl text-gray-600 mb-8">
                With over 30 years of innovation, we deliver enterprise-grade solutions that drive real business results.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Database className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Enterprise Expertise</h3>
                    <p className="text-gray-600">Deep knowledge in SAP, IoT, and enterprise systems with proven track record.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Zap className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h3>
                    <p className="text-gray-600">Latest frameworks and technologies to keep your business ahead of the curve.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <BarChart3 className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Data-Driven Results</h3>
                    <p className="text-gray-600">Analytics and insights that transform data into actionable business intelligence.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
                <p className="mb-6">Schedule a free consultation with our experts to discuss your project requirements.</p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-sm font-bold">1</span>
                    </div>
                    <span>Free consultation & requirements analysis</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-sm font-bold">2</span>
                    </div>
                    <span>Custom solution design & proposal</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                      <span className="text-sm font-bold">3</span>
                    </div>
                    <span>Implementation & ongoing support</span>
                  </div>
                </div>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Get Free Quote
                </button>
              </div>
              
              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-6">Ready to Transform?</h2>
          <p className="text-2xl mb-12 max-w-2xl mx-auto text-gray-300">
            Join 100+ enterprises who trust Bandy & Moot for their digital transformation journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-12 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
            >
              START YOUR PROJECT
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-white/30 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              SCHEDULE CONSULTATION
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
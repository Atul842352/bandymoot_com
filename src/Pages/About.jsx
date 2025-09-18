import React from 'react';
import { Award, Users, Globe, Target, CheckCircle, ArrowRight } from 'lucide-react';

const About = ({ setCurrentPage }) => {
  const stats = [
    { number: "30+", label: "Years of Innovation", color: "text-blue-400" },
    { number: "10+", label: "Projects Completed", color: "text-purple-400" },
    { number: "50+", label: "Enterprise Clients", color: "text-cyan-400" },
    { number: "99%", label: "Client Satisfaction", color: "text-green-400" }
  ];

  const values = [
    {
      icon: <Award className="text-blue-600" size={32} />,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering solutions that exceed expectations and drive real business value.",
      color: "bg-blue-100"
    },
    {
      icon: <Users className="text-purple-600" size={32} />,
      title: "Partnership",
      description: "We build lasting relationships based on trust, transparency, and mutual success with our clients worldwide.",
      color: "bg-purple-100"
    },
    {
      icon: <Globe className="text-green-600" size={32} />,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and methodologies to deliver innovative solutions that transform businesses.",
      color: "bg-green-100"
    },
    {
      icon: <Target className="text-red-600" size={32} />,
      title: "Results",
      description: "We focus on measurable outcomes and tangible results that contribute to our clients' long-term success.",
      color: "bg-red-100"
    }
  ];

  const milestones = [
    { year: "1994", title: "Company Founded", description: "Started with a vision to transform enterprise technology" },
    { year: "2000", title: "SAP Partnership", description: "Became certified SAP solution provider" },
    { year: "2010", title: "Digital Expansion", description: "Extended services to include web and mobile development" },
    { year: "2018", title: "IoT & Analytics", description: "Launched IoT and data analytics practice" },
    { year: "2024", title: "AI Integration", description: "Leading AI-powered enterprise solutions" }
  ];

  return (
    <div className="pt-24 overflow-hidden" id='about'>
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white relative">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 mb-6">
              <span className="text-blue-300 text-sm font-medium">ABOUT OUR COMPANY</span>
            </div>
            <h1 className="text-6xl font-black mb-6">
              BANDY & MOOT
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                INNOVATION STORY
              </span>
            </h1>
            <p className="text-2xl text-blue-200 max-w-4xl mx-auto">
              30+ years of excellence in enterprise solutions and digital transformation
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-2`}>
                  {stat.number}
                </div>
                <div className="text-gray-300 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 1994 with a vision to bridge the gap between complex enterprise technology 
                  and business needs, Bandy & Moot has evolved into a trusted partner for organizations 
                  seeking digital transformation across the globe.
                </p>
                <p>
                  Our journey began with SAP implementations and has expanded to encompass the entire 
                  spectrum of enterprise technology solutions. We've grown from a small team of passionate 
                  developers to a comprehensive technology consulting firm with expertise spanning multiple domains.
                </p>
                <p>
                  Today, we're proud to be at the forefront of emerging technologies, helping businesses 
                  leverage IoT, AI, and advanced analytics to stay competitive in an ever-evolving digital landscape.
                </p>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('services')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  Explore Our Services <ArrowRight className="ml-2" size={20} />
                </button>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Mission & Vision</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-semibold mb-3 flex items-center">
                      <Target className="mr-2" size={20} />
                      Mission
                    </h4>
                    <p className="text-blue-100">
                      To empower businesses with innovative technology solutions that drive efficiency, 
                      growth, and sustainable digital transformation.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold mb-3 flex items-center">
                      <Globe className="mr-2" size={20} />
                      Vision
                    </h4>
                    <p className="text-blue-100">
                      To be the global leader in enterprise technology solutions, recognized for 
                      innovation, excellence, and transformative business impact.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and define who we are as a company
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className={`w-16 h-16 ${value.color} rounded-xl flex items-center justify-center mb-4`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our 30+ year history</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-blue-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work with Us?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-blue-100">
            Join the growing list of enterprises who trust Bandy & Moot for their most critical technology initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Start Your Project
            </button>
            <button 
              onClick={() => setCurrentPage('services')}
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              View Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
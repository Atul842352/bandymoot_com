import React from 'react';
import { CheckCircle, Award, ArrowRight, ArrowLeft, Star, Users, Clock, Shield } from 'lucide-react';

const ServiceDetail = ({ service, setCurrentPage }) => {
  if (!service) {
    return (
      <div className="pt-24 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Service not found</h1>
          <p className="text-gray-600 mb-8">The service you're looking for doesn't exist.</p>
          <button 
            onClick={() => setCurrentPage('services')}
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors flex items-center mx-auto"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Services
          </button>
        </div>
      </div>
    );
  }

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechCorp Industries",
      content: "The SAP implementation transformed our entire business process. Exceptional expertise and support.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Operations Director, GlobalTech",
      content: "Outstanding data analytics solution that gave us insights we never had before. Highly recommend!",
      rating: 5
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Requirements",
      description: "Deep analysis of your current systems and business requirements",
      duration: "1-2 weeks"
    },
    {
      step: "02",
      title: "Solution Design",
      description: "Custom solution architecture tailored to your specific needs",
      duration: "2-3 weeks"
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Agile development with continuous testing and quality assurance",
      duration: "4-12 weeks"
    },
    {
      step: "04",
      title: "Deployment & Training",
      description: "Seamless deployment with comprehensive user training and support",
      duration: "1-2 weeks"
    }
  ];

  return (
    <div className="pt-24 overflow-hidden" id='edetail'>
      {/* Hero Section */}
      <section className={`py-24 bg-gradient-to-br ${service.color} text-white relative`}>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button 
            onClick={() => setCurrentPage('services')}
            className="flex items-center text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to All Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-6">
                  {service.icon}
                </div>
                <div>
                  <h1 className="text-5xl font-black mb-2">{service.shortTitle}</h1>
                  <p className="text-white/80 text-lg">Enterprise Solution</p>
                </div>
              </div>
              
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center"
                >
                  Get Free Quote <ArrowRight className="ml-2" size={20} />
                </button>
                <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm">
                  Schedule Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-white/80">
                      <Clock className="mr-2" size={16} />
                      Implementation Time
                    </span>
                    <span className="font-semibold">4-16 weeks</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-white/80">
                      <Users className="mr-2" size={16} />
                      Team Size
                    </span>
                    <span className="font-semibold">3-8 experts</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-white/80">
                      <Shield className="mr-2" size={16} />
                      Support
                    </span>
                    <span className="font-semibold">24/7 available</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-white/80">
                      <Award className="mr-2" size={16} />
                      Success Rate
                    </span>
                    <span className="font-semibold">99%+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Features</h2>
              <div className="space-y-6">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="text-green-500 mr-4 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature}</h3>
                      <p className="text-gray-600">
                        Comprehensive implementation with best practices and industry standards.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Business Benefits</h2>
              <div className="space-y-6">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <Award className="text-blue-500 mr-4 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit}</h3>
                      <p className="text-gray-600">
                        Measurable impact on your business operations and bottom line.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-xl text-gray-600">
              We use industry-leading technologies and frameworks
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {service.technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">{tech.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">
              Structured approach ensuring successful project delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connection line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gray-200 transform translate-x-4"></div>
                )}
                
                <div className="bg-white rounded-lg shadow-lg p-6 relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-center mb-3">{step.description}</p>
                  <div className="text-center">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                      {step.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-300">
              Real feedback from businesses we've helped transform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className="text-white/90 mb-6 text-lg italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                    <span className="font-bold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-24 bg-gradient-to-r ${service.color} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Contact our experts to discuss your {service.shortTitle} requirements and get a custom solution proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-gray-900 px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Get Free Consultation
            </button>
            <button 
              onClick={() => setCurrentPage('services')}
              className="border-2 border-white/30 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
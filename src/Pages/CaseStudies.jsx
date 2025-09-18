import React from 'react';
import { CheckCircle, ArrowRight, TrendingUp, Users, Clock, Award } from 'lucide-react';

const CaseStudies = ({ setCurrentPage }) => {
  const caseStudies = [
    {
      id: 1,
      title: "SAP S/4HANA Digital Transformation",
      client: "Global Manufacturing Corporation",
      industry: "Manufacturing",
      challenge: "Legacy ERP system migration and process optimization across 15 countries",
      solution: "Complete SAP S/4HANA implementation with custom ABAP development and data migration",
      duration: "18 months",
      teamSize: "25 experts",
      results: [
        "40% reduction in processing time",
        "25% cost savings in operations",
        "$2.5M annual savings achieved",
        "99.9% system uptime maintained",
        "Real-time visibility across operations"
      ],
      technologies: ["SAP S/4HANA", "SAP ABAP", "SAP Fiori", "SAP Analytics Cloud"],
      gradient: "from-blue-600 to-blue-800",
      featured: true
    },
    {
      id: 2,
      title: "IoT-Enabled Smart Supply Chain",
      client: "International Logistics Provider",
      industry: "Logistics & Transportation",
      challenge: "Lack of real-time tracking and predictive maintenance across fleet operations",
      solution: "Custom IoT solution with sensor networks, real-time analytics, and predictive maintenance",
      duration: "12 months",
      teamSize: "18 experts",
      results: [
        "99.5% fleet uptime achieved",
        "30% reduction in maintenance costs",
        "Real-time asset tracking implemented",
        "50% improvement in delivery accuracy",
        "Predictive maintenance system deployed"
      ],
      technologies: ["AWS IoT", "Edge Computing", "Machine Learning", "Real-time Analytics"],
      gradient: "from-purple-600 to-purple-800",
      featured: false
    },
    {
      id: 3,
      title: "Advanced Data Analytics Platform",
      client: "Multi-National Retail Chain",
      industry: "Retail & E-commerce",
      challenge: "Fragmented data sources and lack of real-time business insights across 500+ stores",
      solution: "Unified data analytics platform with custom dashboards and predictive analytics",
      duration: "8 months",
      teamSize: "12 experts",
      results: [
        "360° customer view implemented",
        "15% increase in sales conversion",
        "Real-time inventory optimization",
        "Reduced stockouts by 35%",
        "Improved demand forecasting accuracy by 60%"
      ],
      technologies: ["Power BI", "Azure Data Factory", "Machine Learning", "Python"],
      gradient: "from-green-600 to-green-800",
      featured: false
    },
    {
      id: 4,
      title: "Mobile-First Digital Banking Solution",
      client: "Regional Banking Institution",
      industry: "Financial Services",
      challenge: "Legacy banking system modernization and mobile customer experience enhancement",
      solution: "Modern mobile banking app with biometric authentication and real-time transactions",
      duration: "14 months",
      teamSize: "20 experts",
      results: [
        "300% increase in mobile adoption",
        "60% reduction in branch visits",
        "Enhanced security with biometrics",
        "99.99% transaction success rate",
        "Award-winning user experience"
      ],
      technologies: ["React Native", "Node.js", "MongoDB", "Blockchain"],
      gradient: "from-cyan-600 to-blue-600",
      featured: false
    }
  ];

  const stats = [
    { number: "100+", label: "Successful Projects", icon: <Award className="text-blue-500" size={24} /> },
    { number: "$50M+", label: "Client Savings Generated", icon: <TrendingUp className="text-green-500" size={24} /> },
    { number: "99%", label: "Client Satisfaction Rate", icon: <Users className="text-purple-500" size={24} /> },
    { number: "24/7", label: "Support & Monitoring", icon: <Clock className="text-orange-500" size={24} /> }
  ];

  const CaseStudyCard = ({ study, isLarge = false }) => (
    <div className={`group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden ${isLarge ? 'md:col-span-2 lg:col-span-2' : ''}`}>
      {/* Header */}
      <div className={`bg-gradient-to-r ${study.gradient} p-6 text-white`}>
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
            {study.industry}
          </span>
          {study.featured && (
            <span className="px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-sm font-bold">
              FEATURED
            </span>
          )}
        </div>
        <h3 className={`font-bold text-white mb-2 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
          {study.title}
        </h3>
        <p className="text-white/90">{study.client}</p>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{study.duration}</div>
            <div className="text-gray-600 text-sm">Duration</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{study.teamSize}</div>
            <div className="text-gray-600 text-sm">Team Size</div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
            <p className="text-gray-600 text-sm">{study.challenge}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
            <p className="text-gray-600 text-sm">{study.solution}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Key Results:</h4>
            <div className="space-y-2">
              {study.results.slice(0, isLarge ? 5 : 3).map((result, index) => (
                <div key={index} className="flex items-center text-sm text-gray-700">
                  <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                  {result}
                </div>
              ))}
              {!isLarge && study.results.length > 3 && (
                <div className="text-sm text-blue-600 font-medium">
                  +{study.results.length - 3} more results
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
            <div className="flex flex-wrap gap-2">
              {study.technologies.map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button className="w-full mt-6 bg-gray-900 text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center group">
          View Full Case Study
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white relative">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 mb-6">
              <span className="text-blue-300 text-sm font-medium">SUCCESS STORIES</span>
            </div>
            <h1 className="text-6xl font-black mb-6">
              CASE <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">STUDIES</span>
            </h1>
            <p className="text-2xl text-blue-200 max-w-4xl mx-auto mb-12">
              Discover how we've helped businesses transform their operations and achieve remarkable results 
              through innovative technology solutions
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world examples of how our solutions have transformed businesses across various industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Featured case study takes more space */}
            <CaseStudyCard study={caseStudies[0]} isLarge={true} />
            {caseStudies.slice(1).map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Industries We Transform</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expertise spans across multiple industries, delivering tailored solutions for unique business challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Manufacturing", projects: "25+ Projects", color: "from-blue-500 to-blue-600" },
              { name: "Healthcare", projects: "15+ Projects", color: "from-green-500 to-green-600" },
              { name: "Financial Services", projects: "20+ Projects", color: "from-purple-500 to-purple-600" },
              { name: "Retail & E-commerce", projects: "18+ Projects", color: "from-orange-500 to-orange-600" },
              { name: "Logistics", projects: "12+ Projects", color: "from-cyan-500 to-cyan-600" },
              { name: "Energy & Utilities", projects: "10+ Projects", color: "from-red-500 to-red-600" },
              { name: "Telecommunications", projects: "8+ Projects", color: "from-indigo-500 to-indigo-600" },
              { name: "Government", projects: "6+ Projects", color: "from-gray-500 to-gray-600" }
            ].map((industry, index) => (
              <div key={index} className="group cursor-pointer">
                <div className={`bg-gradient-to-br ${industry.color} rounded-2xl p-6 text-white hover:scale-105 transition-transform duration-300`}>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-xl font-bold">{industry.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{industry.name}</h3>
                  <p className="text-white/80 text-sm">{industry.projects}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Success Formula</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The proven methodology that ensures project success across all our engagements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Deep Discovery",
                description: "Comprehensive analysis of business requirements, current systems, and strategic objectives"
              },
              {
                step: "02",
                title: "Strategic Design",
                description: "Custom solution architecture with scalability, security, and performance considerations"
              },
              {
                step: "03",
                title: "Agile Execution",
                description: "Iterative development with regular stakeholder feedback and continuous quality assurance"
              },
              {
                step: "04",
                title: "Seamless Delivery",
                description: "Smooth deployment, comprehensive training, and ongoing support for sustained success"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{item.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Create Your Success Story?</h2>
          <p className="text-2xl mb-12 max-w-3xl mx-auto text-blue-100">
            Join the growing list of successful businesses who have transformed their operations with our expertise. 
            Let's discuss how we can help you achieve similar results.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-blue-600 px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Start Your Project
            </button>
            <button 
              onClick={() => setCurrentPage('services')}
              className="border-2 border-white/30 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
import React from 'react';
import { Database, Zap, BarChart3, Smartphone, Globe, Brain, CheckCircle, ArrowRight } from 'lucide-react';

const Services = ({ setCurrentPage, setSelectedService }) => {
  const services = [
    {
      id: 'sap-abap',
      title: "SAP ABAP Development",
      shortTitle: "SAP ABAP",
      description: "Advanced Business Application Programming for enterprise SAP solutions with cutting-edge development practices and optimization techniques.",
      icon: <Database className="text-white" size={32} />,
      color: "from-blue-600 to-blue-800",
      features: ["Custom Report Development", "Form & Script Development", "Enhancement Framework", "Performance Tuning", "Integration Solutions", "Legacy System Migration"],
      benefits: ["Improved System Performance", "Enhanced User Experience", "Reduced Processing Time", "Better Integration"],
      technologies: ["SAP NetWeaver", "ABAP Objects", "Web Dynpro", "Adobe Forms"]
    },
    {
      id: 'sap-mm',
      title: "SAP Materials Management",
      shortTitle: "SAP MM",
      description: "Comprehensive MM solutions for procurement, inventory management, and vendor relations with advanced analytics and automation.",
      icon: <Database className="text-white" size={32} />,
      color: "from-green-600 to-green-800",
      features: ["Procurement Process Design", "Inventory Optimization", "Vendor Management", "Purchase Analytics", "Material Master Data", "Approval Workflows"],
      benefits: ["Streamlined Procurement", "Cost Optimization", "Better Vendor Relations", "Improved Compliance"],
      technologies: ["SAP MM", "SAP Ariba", "SAP Fieldglass", "SAP Analytics Cloud"]
    },
    {
      id: 'sap-ibp',
      title: "SAP Integrated Business Planning",
      shortTitle: "SAP IBP",
      description: "Advanced planning and forecasting solutions for supply chain optimization with real-time analytics and machine learning.",
      icon: <BarChart3 className="text-white" size={32} />,
      color: "from-purple-600 to-purple-800",
      features: ["Demand Planning", "Supply Planning", "Inventory Optimization", "S&OP Processes", "What-if Scenarios", "Predictive Analytics"],
      benefits: ["Accurate Forecasting", "Reduced Inventory Costs", "Improved Agility", "Enhanced Collaboration"],
      technologies: ["SAP IBP", "SAP HANA", "Machine Learning", "SAP Analytics Cloud"]
    },
    {
      id: 'iot-solutions',
      title: "IoT Solutions & Implementation",
      shortTitle: "IoT Solutions",
      description: "Complete Internet of Things solutions for smart business operations, real-time monitoring, and predictive maintenance.",
      icon: <Zap className="text-white" size={32} />,
      color: "from-orange-600 to-red-600",
      features: ["Sensor Integration", "Real-time Monitoring", "Edge Computing", "Cloud Connectivity", "Data Analytics", "Alert Systems"],
      benefits: ["Operational Insights", "Predictive Maintenance", "Energy Efficiency", "Improved Safety"],
      technologies: ["AWS IoT", "Azure IoT", "Edge Computing", "MQTT Protocol"]
    },
    {
      id: 'web-development',
      title: "Modern Web Development",
      shortTitle: "Web Development",
      description: "Responsive, scalable web applications built with modern frameworks, microservices architecture, and cloud-native technologies.",
      icon: <Globe className="text-white" size={32} />,
      color: "from-cyan-600 to-blue-600",
      features: ["React/Angular/Vue", "Node.js Backend", "Microservices", "Cloud Deployment", "Progressive Web Apps", "API Development"],
      benefits: ["Fast Performance", "Scalable Architecture", "Modern UI/UX", "Cross-platform"],
      technologies: ["React", "Node.js", "Docker", "Kubernetes", "AWS/Azure"]
    },
    {
      id: 'android-development',
      title: "Android & Mobile Development",
      shortTitle: "Mobile Development",
      description: "Native and cross-platform mobile applications with modern design patterns, offline capabilities, and seamless user experiences.",
      icon: <Smartphone className="text-white" size={32} />,
      color: "from-green-500 to-teal-600",
      features: ["Native Android", "React Native", "Flutter", "Kotlin/Java", "Offline Sync", "Push Notifications"],
      benefits: ["Native Performance", "Rich User Experience", "App Store Optimization", "Cross-platform Reach"],
      technologies: ["Android Studio", "React Native", "Flutter", "Firebase"]
    },
    {
      id: 'data-analytics',
      title: "Data Analytics & Business Intelligence",
      shortTitle: "Data Analytics",
      description: "Transform raw data into actionable business insights with advanced analytics, visualization, and real-time reporting capabilities.",
      icon: <BarChart3 className="text-white" size={32} />,
      color: "from-purple-500 to-pink-600",
      features: ["Business Intelligence", "Data Visualization", "Custom Dashboards", "Real-time Analytics", "ETL Processes", "Data Warehousing"],
      benefits: ["Data-driven Decisions", "Performance Monitoring", "Predictive Insights", "Competitive Advantage"],
      technologies: ["Power BI", "Tableau", "Apache Spark", "Python/R"]
    },
    {
      id: 'data-science',
      title: "Data Science & AI Solutions",
      shortTitle: "Data Science",
      description: "Advanced data science solutions including machine learning models, AI implementations, and predictive analytics for business optimization.",
      icon: <Brain className="text-white" size={32} />,
      color: "from-indigo-600 to-purple-700",
      features: ["Machine Learning Models", "AI Implementation", "Predictive Analytics", "Natural Language Processing", "Computer Vision", "Deep Learning"],
      benefits: ["Automated Insights", "Pattern Recognition", "Future Predictions", "Process Optimization"],
      technologies: ["Python", "TensorFlow", "scikit-learn", "AWS SageMaker"]
    }
  ];

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setCurrentPage('service-detail');
  };

  const ServiceCard = ({ service }) => ( 
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer transform hover:scale-105"
         onClick={() => handleServiceClick(service)} id='services'>
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${service.color} p-6`}>
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
            {service.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">{service.shortTitle}</h3>
            <p className="text-white/80 text-sm">Enterprise Solution</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
        
        {/* Key Features */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
          <div className="grid grid-cols-1 gap-2">
            {service.features.slice(0, 4).map((feature, index) => (
              <div key={index} className="flex items-center text-sm text-gray-700">
                <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech, index) => (
              <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center group-hover:bg-gray-700">
          Learn More & Get Quote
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
              <span className="text-blue-300 text-sm font-medium">ENTERPRISE SOLUTIONS</span>
            </div>
            <h1 className="text-6xl font-black mb-6">
              OUR <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">SERVICES</span>
            </h1>
            <p className="text-2xl text-blue-200 max-w-4xl mx-auto mb-12">
              Comprehensive technology solutions designed to accelerate your business growth 
              and digital transformation journey
            </p>

            {/* Service Categories */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="px-6 py-2 bg-blue-500/20 rounded-full border border-blue-400/30 text-blue-300">SAP Solutions</span>
              <span className="px-6 py-2 bg-purple-500/20 rounded-full border border-purple-400/30 text-purple-300">IoT & Analytics</span>
              <span className="px-6 py-2 bg-cyan-500/20 rounded-full border border-cyan-400/30 text-cyan-300">Development Services</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete Technology Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From SAP implementations to cutting-edge IoT solutions, we provide end-to-end 
              technology services that transform businesses and drive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Our Services?</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Database className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise Expertise</h3>
                    <p className="text-gray-600">
                      30+ years of experience in enterprise solutions with deep knowledge of SAP, 
                      IoT, and modern development frameworks.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Zap className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Cutting-Edge Technology</h3>
                    <p className="text-gray-600">
                      We leverage the latest technologies and frameworks to build scalable, 
                      future-proof solutions that grow with your business.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Proven Track Record</h3>
                    <p className="text-gray-600">
                      100+ successful projects across various industries with 99% client 
                      satisfaction rate and long-term partnerships.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <Globe className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Delivery</h3>
                    <p className="text-gray-600">
                      Worldwide service delivery with local expertise and 24/7 support 
                      to ensure your projects succeed anywhere.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Service Delivery Process</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Discovery & Analysis</h4>
                      <p className="text-white/90 text-sm">Understanding your requirements and current systems</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Solution Design</h4>
                      <p className="text-white/90 text-sm">Creating custom solutions tailored to your business</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Implementation</h4>
                      <p className="text-white/90 text-sm">Agile development with regular updates and testing</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-sm font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Support & Optimization</h4>
                      <p className="text-white/90 text-sm">Ongoing support and continuous improvement</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="mt-8 w-full bg-white text-blue-600 py-3 px-6 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start Your Project Today
                </button>
              </div>
              
              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Industries We Serve</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our solutions power businesses across diverse industries worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              'Manufacturing', 'Healthcare', 'Finance', 'Retail', 'Logistics', 'Energy',
              'Automotive', 'Pharmaceuticals', 'Telecommunications', 'Government', 'Education', 'Real Estate'
            ].map((industry, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-white/20 transition-colors">
                  <span className="text-2xl font-bold">{industry.charAt(0)}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {industry}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-2xl mb-12 max-w-3xl mx-auto text-blue-100">
            Get in touch with our experts to discuss your project requirements and 
            discover how our solutions can drive your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-blue-600 px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              Get Free Consultation
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-white/30 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Learn About Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
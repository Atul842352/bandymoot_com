import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const ServiceCard = ({ title, description, icon, color, features, onLearnMore }) => {
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${color} p-8 hover:scale-105 transition-all duration-500 cursor-pointer`}>
      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mr-4">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        
        {/* Description */}
        <p className="text-white/90 mb-6 leading-relaxed">{description}</p>
        
        {/* Features List */}
        <ul className="space-y-2 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-white/80">
              <CheckCircle size={16} className="mr-2 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button 
          onClick={onLearnMore}
          className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium hover:bg-white/30 transition-all duration-300 flex items-center group-hover:scale-105"
        >
          LEARN MORE 
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
        </button>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-lg rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-white/10 rounded-full"></div>
      </div>

      {/* Hover Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

// Alternative Simple Service Card
export const SimpleServiceCard = ({ title, description, features, onLearnMore }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-200 group">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      
      <div className="mb-4">
        <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
        <ul className="space-y-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-700">
              <CheckCircle size={14} className="text-green-500 mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <button 
        onClick={onLearnMore}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors font-medium group-hover:scale-105 transform duration-200"
      >
        Learn More
      </button>
    </div>
  );
};

export default ServiceCard;
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">B&M</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Bandy & Moot Pvt Ltd</h3>
                <p className="text-gray-400">Enterprise Solutions & Digital Innovation</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Leading provider of SAP solutions, IoT implementations, and digital transformation 
              services for enterprise clients worldwide.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-white font-bold text-sm">Li</span>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-white font-bold text-sm">Tw</span>
              </div>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                <span className="text-white font-bold text-sm">Fb</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Solutions</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">SAP ABAP</li>
              <li className="hover:text-white cursor-pointer transition-colors">SAP MM & IBP</li>
              <li className="hover:text-white cursor-pointer transition-colors">IoT Solutions</li>
              <li className="hover:text-white cursor-pointer transition-colors">Data Analytics</li>
              <li className="hover:text-white cursor-pointer transition-colors">Mobile Development</li>
              <li className="hover:text-white cursor-pointer transition-colors">Web Development</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center hover:text-white transition-colors">
                <Phone size={16} className="mr-3" />
                <span>+91-XXXXXXXXXX</span>
              </div>
              <div className="flex items-center hover:text-white transition-colors">
                <Mail size={16} className="mr-3" />
                <span>info@bandymoot.com</span>
              </div>
              <div className="flex items-center hover:text-white transition-colors">
                <MapPin size={16} className="mr-3" />
                <span>Prayagraj, India</span>
              </div>
            </div>

            {/* Office Hours */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3">Business Hours</h5>
              <div className="space-y-1 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>Closed</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-center md:text-left">
              &copy; 2024 Bandy & Moot Pvt Ltd. All rights reserved. | 30+ Years of Innovation
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
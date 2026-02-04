import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Veterans Resource Platform</h3>
            <p className="text-gray-400 text-sm">
              Connecting former service members with essential healthcare services and resources.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/providers" className="text-gray-400 hover:text-white transition">Find Providers</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-white transition">Resources</Link></li>
              <li><Link to="/appointments" className="text-gray-400 hover:text-white transition">Appointments</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-white transition">Dashboard</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2 text-gray-400">
                <FaPhone />
                <span>1-800-VETERANS</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <FaEnvelope />
                <span>support@veteransplatform.com</span>
              </li>
              <li className="text-gray-400 mt-4">
                <p className="font-semibold text-red-400">Crisis Line: 988 then Press 1</p>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Veterans Resource Platform. All rights reserved.</p>
          <p className="mt-2">Serving those who served our nation.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

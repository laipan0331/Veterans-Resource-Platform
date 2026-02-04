import React from 'react';
import { Link } from 'react-router-dom';
import { FaHospital, FaCalendar, FaBook, FaShieldAlt } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Welcome to Veterans Resource Platform
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Your comprehensive portal connecting former service members with essential healthcare services, 
              appointments, and resources. We're here to serve those who served our nation.
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/register" className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Get Started
              </Link>
              <Link to="/providers" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                Find Providers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaHospital className="text-blue-700 text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Healthcare Providers</h3>
              <p className="text-gray-600">
                Find VA facilities and community healthcare providers accepting veteran benefits.
              </p>
              <Link to="/providers" className="text-blue-700 font-semibold mt-4 inline-block hover:underline">
                Search Providers →
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaCalendar className="text-blue-700 text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Appointment Management</h3>
              <p className="text-gray-600">
                Schedule, manage, and track your healthcare appointments in one place.
              </p>
              <Link to="/appointments" className="text-blue-700 font-semibold mt-4 inline-block hover:underline">
                Manage Appointments →
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaBook className="text-blue-700 text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Resources & Support</h3>
              <p className="text-gray-600">
                Access guides, tools, and resources for benefits, mental health, and more.
              </p>
              <Link to="/resources" className="text-blue-700 font-semibold mt-4 inline-block hover:underline">
                Browse Resources →
              </Link>
            </div>

            {/* Feature 4 */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaShieldAlt className="text-blue-700 text-5xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
              <p className="text-gray-600">
                Your health information is protected with military-grade security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-700">10,000+</div>
              <div className="text-gray-600 mt-2">Registered Veterans</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700">500+</div>
              <div className="text-gray-600 mt-2">Healthcare Providers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-700">50,000+</div>
              <div className="text-gray-600 mt-2">Appointments Scheduled</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">
            Join thousands of veterans accessing quality healthcare services.
          </p>
          <Link to="/register" className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
            Create Your Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

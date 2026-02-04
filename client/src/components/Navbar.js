import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">🇺🇸 Veterans Resource Platform</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/providers" className="hover:text-blue-200 transition">
              Find Providers
            </Link>
            <Link to="/resources" className="hover:text-blue-200 transition">
              Resources
            </Link>
            
            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-blue-200 transition">
                  Dashboard
                </Link>
                <Link to="/appointments" className="hover:text-blue-200 transition">
                  Appointments
                </Link>
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="flex items-center space-x-2 hover:text-blue-200">
                    <FaUser />
                    <span>{user.firstName}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-800 px-4 py-2 rounded-lg transition"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-blue-200 transition">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-800 px-4 py-2 rounded-lg transition">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-600"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link to="/providers" className="hover:text-blue-200 transition">
                Find Providers
              </Link>
              <Link to="/resources" className="hover:text-blue-200 transition">
                Resources
              </Link>
              
              {user ? (
                <>
                  <Link to="/dashboard" className="hover:text-blue-200 transition">
                    Dashboard
                  </Link>
                  <Link to="/appointments" className="hover:text-blue-200 transition">
                    Appointments
                  </Link>
                  <Link to="/profile" className="hover:text-blue-200 transition">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left hover:text-blue-200 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="hover:text-blue-200 transition">
                    Login
                  </Link>
                  <Link to="/register" className="hover:text-blue-200 transition">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

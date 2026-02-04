import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaCalendar, FaHospital, FaBook, FaExclamationTriangle } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    upcomingAppointments: 0,
    totalAppointments: 0,
    favoriteProviders: 0
  });
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [appointmentsRes, upcomingRes] = await Promise.all([
        axios.get('/api/appointments'),
        axios.get('/api/appointments/filter/upcoming')
      ]);

      setStats({
        upcomingAppointments: upcomingRes.data.count || 0,
        totalAppointments: appointmentsRes.data.count || 0,
        favoriteProviders: 0
      });

      setUpcomingAppointments(upcomingRes.data.data.appointments || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-2">Here's an overview of your healthcare activities</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-blue-50 border-l-4 border-blue-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Appointments</p>
              <p className="text-3xl font-bold text-blue-700">{stats.upcomingAppointments}</p>
            </div>
            <FaCalendar className="text-blue-700 text-4xl" />
          </div>
        </div>

        <div className="card bg-green-50 border-l-4 border-green-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Appointments</p>
              <p className="text-3xl font-bold text-green-700">{stats.totalAppointments}</p>
            </div>
            <FaHospital className="text-green-700 text-4xl" />
          </div>
        </div>

        <div className="card bg-purple-50 border-l-4 border-purple-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Resources Viewed</p>
              <p className="text-3xl font-bold text-purple-700">0</p>
            </div>
            <FaBook className="text-purple-700 text-4xl" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/appointments" className="btn-primary text-center">
            Schedule Appointment
          </Link>
          <Link to="/providers" className="btn-secondary text-center">
            Find Providers
          </Link>
          <Link to="/resources" className="btn-secondary text-center">
            Browse Resources
          </Link>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">Upcoming Appointments</h2>
        {upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {upcomingAppointments.map(appointment => (
              <div key={appointment._id} className="border-l-4 border-blue-700 pl-4 py-2 bg-gray-50 rounded">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{appointment.provider?.name}</h3>
                    <p className="text-gray-600">{appointment.specialty}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(appointment.appointmentDate).toLocaleDateString()} at {appointment.appointmentTime}
                    </p>
                    <span className={`badge mt-2 ${
                      appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                  <Link to="/appointments" className="text-blue-700 hover:underline text-sm">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <FaExclamationTriangle className="mx-auto text-4xl mb-2" />
            <p>No upcoming appointments</p>
            <Link to="/appointments" className="text-blue-700 hover:underline mt-2 inline-block">
              Schedule your first appointment
            </Link>
          </div>
        )}
      </div>

      {/* Emergency Support */}
      <div className="card bg-red-50 border-l-4 border-red-600 mt-8">
        <div className="flex items-start space-x-4">
          <FaExclamationTriangle className="text-red-600 text-3xl flex-shrink-0" />
          <div>
            <h3 className="text-lg font-bold text-red-900">Veterans Crisis Line</h3>
            <p className="text-red-800 mb-2">
              If you're a veteran in crisis or concerned about one, help is available 24/7.
            </p>
            <div className="space-y-1">
              <p className="font-semibold text-red-900">Call: 988 then Press 1</p>
              <p className="font-semibold text-red-900">Text: 838255</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

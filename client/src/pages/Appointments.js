import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaCalendar, FaPlus, FaTimes, FaCheckCircle } from 'react-icons/fa';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    provider: '',
    appointmentDate: '',
    appointmentTime: '',
    type: 'In-Person',
    purpose: '',
    specialty: ''
  });

  const appointmentTypes = ['In-Person', 'Telehealth', 'Phone'];
  const specialties = [
    'Primary Care', 'Mental Health', 'PTSD Treatment', 'Physical Therapy',
    'Cardiology', 'Orthopedics', 'Neurology', 'Other'
  ];

  useEffect(() => {
    fetchAppointments();
    fetchProviders();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('/api/appointments');
      setAppointments(response.data.data.appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProviders = async () => {
    try {
      const response = await axios.get('/api/providers');
      setProviders(response.data.data.providers || []);
    } catch (error) {
      console.error('Error fetching providers:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/appointments', formData);
      toast.success('Appointment scheduled successfully!');
      setShowForm(false);
      setFormData({
        provider: '',
        appointmentDate: '',
        appointmentTime: '',
        type: 'In-Person',
        purpose: '',
        specialty: ''
      });
      fetchAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to schedule appointment');
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      await axios.put(`/api/appointments/${id}/cancel`, {
        reason: 'Cancelled by veteran'
      });
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (error) {
      toast.error('Failed to cancel appointment');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Scheduled': 'bg-yellow-100 text-yellow-800',
      'Confirmed': 'bg-green-100 text-green-800',
      'Completed': 'bg-blue-100 text-blue-800',
      'Cancelled': 'bg-red-100 text-red-800',
      'Rescheduled': 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Appointments</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center"
        >
          <FaPlus className="mr-2" />
          Schedule Appointment
        </button>
      </div>

      {/* Appointment Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Schedule New Appointment</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
                  <FaTimes size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Provider *</label>
                  <select
                    required
                    value={formData.provider}
                    onChange={(e) => setFormData({...formData, provider: e.target.value})}
                    className="input-field"
                  >
                    <option value="">Select a provider</option>
                    {providers.map(provider => (
                      <option key={provider._id} value={provider._id}>
                        {provider.name} - {provider.type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.appointmentDate}
                      onChange={(e) => setFormData({...formData, appointmentDate: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Time *</label>
                    <input
                      type="time"
                      required
                      value={formData.appointmentTime}
                      onChange={(e) => setFormData({...formData, appointmentTime: e.target.value})}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Appointment Type *</label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="input-field"
                  >
                    {appointmentTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Specialty *</label>
                  <select
                    required
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    className="input-field"
                  >
                    <option value="">Select specialty</option>
                    {specialties.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Purpose *</label>
                  <textarea
                    required
                    value={formData.purpose}
                    onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                    className="input-field"
                    rows="3"
                    placeholder="Describe the purpose of your visit..."
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button type="submit" className="btn-primary flex-1">
                    Schedule Appointment
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.length > 0 ? (
          appointments.map(appointment => (
            <div key={appointment._id} className="card">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-blue-700">
                        {appointment.provider?.name}
                      </h3>
                      <p className="text-gray-600">{appointment.specialty}</p>
                    </div>
                    <span className={`badge ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                    <div className="flex items-center">
                      <FaCalendar className="mr-2" />
                      <span>
                        {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <FaCheckCircle className="mr-2" />
                      <span>{appointment.appointmentTime} - {appointment.type}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">
                    <span className="font-semibold">Purpose:</span> {appointment.purpose}
                  </p>

                  {appointment.notes?.veteranNotes && (
                    <p className="text-sm text-gray-700 mb-3">
                      <span className="font-semibold">Notes:</span> {appointment.notes.veteranNotes}
                    </p>
                  )}

                  {appointment.provider?.address && (
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Location:</span>{' '}
                      {appointment.provider.address.street}, {appointment.provider.address.city},{' '}
                      {appointment.provider.address.state}
                    </p>
                  )}
                </div>
              </div>

              {(appointment.status === 'Scheduled' || appointment.status === 'Confirmed') && (
                <div className="mt-4 pt-4 border-t flex space-x-3">
                  <button
                    onClick={() => handleCancel(appointment._id)}
                    className="text-red-600 hover:text-red-800 text-sm font-semibold"
                  >
                    Cancel Appointment
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 card">
            <FaCalendar className="mx-auto text-gray-400 text-5xl mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Appointments Yet</h3>
            <p className="text-gray-500 mb-6">Schedule your first appointment to get started</p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Schedule Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;

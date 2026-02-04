import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaStar } from 'react-icons/fa';

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    specialty: '',
    type: '',
    city: '',
    acceptsVA: true
  });

  const specialties = [
    'Primary Care', 'Mental Health', 'PTSD Treatment', 'Physical Therapy',
    'Cardiology', 'Orthopedics', 'Neurology', 'Oncology', 'Rehabilitation',
    'Emergency Care', 'Dental', 'Vision', 'Audiology'
  ];

  const providerTypes = [
    'Hospital', 'Clinic', 'Mental Health Center', 'Pharmacy',
    'Specialist', 'VA Facility', 'Community Provider'
  ];

  useEffect(() => {
    fetchProviders();
  }, [filters]);

  const fetchProviders = async () => {
    try {
      const params = {};
      if (filters.specialty) params.specialty = filters.specialty;
      if (filters.type) params.type = filters.type;
      if (filters.city) params.city = filters.city;
      if (filters.acceptsVA) params.acceptsVA = 'true';

      const response = await axios.get('/api/providers', { params });
      setProviders(response.data.data.providers || []);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters({
      ...filters,
      [name]: type === 'checkbox' ? checked : value
    });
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
      <h1 className="text-3xl font-bold mb-8">Find Healthcare Providers</h1>

      {/* Filters */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <FaSearch className="mr-2" />
          Search Filters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Specialty
            </label>
            <select
              name="specialty"
              value={filters.specialty}
              onChange={handleFilterChange}
              className="input-field"
            >
              <option value="">All Specialties</option>
              {specialties.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Provider Type
            </label>
            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="input-field"
            >
              <option value="">All Types</option>
              {providerTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              type="text"
              name="city"
              value={filters.city}
              onChange={handleFilterChange}
              placeholder="Enter city"
              className="input-field"
            />
          </div>

          <div className="flex items-end">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="acceptsVA"
                checked={filters.acceptsVA}
                onChange={handleFilterChange}
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700">Accepts VA Benefits</span>
            </label>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-gray-600">
          Found <span className="font-semibold">{providers.length}</span> providers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map(provider => (
          <Link
            key={provider._id}
            to={`/providers/${provider._id}`}
            className="card hover:shadow-xl transition"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold text-blue-700">{provider.name}</h3>
              {provider.acceptsVA && (
                <span className="badge bg-green-100 text-green-800 text-xs">VA</span>
              )}
            </div>

            <p className="text-gray-600 text-sm mb-2">{provider.type}</p>

            <div className="flex items-center text-sm text-gray-500 mb-2">
              <FaMapMarkerAlt className="mr-1" />
              <span>
                {provider.address?.city}, {provider.address?.state}
              </span>
            </div>

            {provider.specialties && provider.specialties.length > 0 && (
              <div className="mb-3">
                <div className="flex flex-wrap gap-1">
                  {provider.specialties.slice(0, 3).map((spec, idx) => (
                    <span key={idx} className="badge bg-blue-100 text-blue-800 text-xs">
                      {spec}
                    </span>
                  ))}
                  {provider.specialties.length > 3 && (
                    <span className="badge bg-gray-100 text-gray-800 text-xs">
                      +{provider.specialties.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {provider.rating && provider.rating.count > 0 && (
              <div className="flex items-center text-sm">
                <FaStar className="text-yellow-500 mr-1" />
                <span className="font-semibold">{provider.rating.average.toFixed(1)}</span>
                <span className="text-gray-500 ml-1">({provider.rating.count} reviews)</span>
              </div>
            )}

            <div className="mt-4 text-blue-700 font-semibold text-sm">
              View Details →
            </div>
          </Link>
        ))}
      </div>

      {providers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No providers found matching your criteria.</p>
          <p className="text-gray-400 mt-2">Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
};

export default Providers;

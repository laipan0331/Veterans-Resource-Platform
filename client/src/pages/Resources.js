import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaSearch, FaBook, FaHeart } from 'react-icons/fa';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    search: ''
  });

  const categories = [
    'Healthcare', 'Mental Health', 'Housing', 'Employment', 'Education',
    'Benefits', 'Legal Assistance', 'Financial Support', 'Family Services',
    'Crisis Support', 'Disability Services'
  ];

  const types = ['Article', 'Guide', 'Video', 'Tool', 'Hotline', 'Program', 'Service'];

  useEffect(() => {
    fetchResources();
  }, [filters.category, filters.type]);

  const fetchResources = async () => {
    try {
      const params = {};
      if (filters.category) params.category = filters.category;
      if (filters.type) params.type = filters.type;

      const response = await axios.get('/api/resources', { params });
      setResources(response.data.data.resources || []);
    } catch (error) {
      console.error('Error fetching resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!filters.search.trim()) {
      fetchResources();
      return;
    }

    try {
      const response = await axios.get('/api/resources/search/query', {
        params: { q: filters.search }
      });
      setResources(response.data.data.resources || []);
    } catch (error) {
      console.error('Error searching resources:', error);
    }
  };

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(filters.search.toLowerCase()) ||
    resource.description.toLowerCase().includes(filters.search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Veteran Resources</h1>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Search</label>
            <div className="flex">
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                placeholder="Search resources..."
                className="input-field rounded-r-none"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button
                onClick={handleSearch}
                className="bg-blue-700 text-white px-4 rounded-r-lg hover:bg-blue-800"
              >
                <FaSearch />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
              className="input-field"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="input-field"
            >
              <option value="">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-gray-600">
          Found <span className="font-semibold">{filteredResources.length}</span> resources
        </p>
      </div>

      {/* Priority Resources */}
      {filteredResources.some(r => r.isPriority) && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-red-700">Priority Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResources.filter(r => r.isPriority).map(resource => (
              <div key={resource._id} className="card bg-red-50 border-l-4 border-red-600">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-red-900">{resource.title}</h3>
                  <span className="badge bg-red-100 text-red-800 text-xs">{resource.type}</span>
                </div>
                <p className="text-gray-700 text-sm mb-3">{resource.description}</p>
                {resource.contact?.phone && (
                  <p className="text-red-700 font-semibold">
                    Call: {resource.contact.phone}
                  </p>
                )}
                {resource.url && (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-700 hover:underline mt-2 inline-block"
                  >
                    Learn More →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.filter(r => !r.isPriority).map(resource => (
          <div key={resource._id} className="card">
            <div className="flex justify-between items-start mb-2">
              <span className="badge bg-blue-100 text-blue-800 text-xs">{resource.category}</span>
              <span className="badge bg-gray-100 text-gray-800 text-xs">{resource.type}</span>
            </div>

            <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{resource.description}</p>

            {resource.contact?.phone && (
              <p className="text-sm mb-2">
                <span className="font-semibold">Phone:</span> {resource.contact.phone}
              </p>
            )}

            {resource.contact?.email && (
              <p className="text-sm mb-2">
                <span className="font-semibold">Email:</span> {resource.contact.email}
              </p>
            )}

            {resource.eligibility && (
              <p className="text-sm text-gray-600 mb-3">
                <span className="font-semibold">Eligibility:</span> {resource.eligibility}
              </p>
            )}

            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <div className="flex items-center text-sm text-gray-500">
                <FaHeart className="mr-1" />
                <span>{resource.helpful?.count || 0} helpful</span>
              </div>
              {resource.url && (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline text-sm font-semibold"
                >
                  Learn More →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <FaBook className="mx-auto text-gray-400 text-5xl mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Resources Found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default Resources;

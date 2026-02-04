import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaGlobe, FaStar, FaClock, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const ProviderDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetchProvider();
  }, [id]);

  const fetchProvider = async () => {
    try {
      const response = await axios.get(`/api/providers/${id}`);
      setProvider(response.data.data.provider);
    } catch (error) {
      console.error('Error fetching provider:', error);
      toast.error('Failed to load provider details');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/providers/${id}/review`, reviewData);
      toast.success('Review submitted successfully!');
      setShowReviewForm(false);
      setReviewData({ rating: 5, comment: '' });
      fetchProvider();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p>Provider not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link to="/providers" className="text-blue-700 hover:underline mb-4 inline-block">
        ← Back to Providers
      </Link>

      {/* Header */}
      <div className="card mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
            <p className="text-lg text-gray-600">{provider.type}</p>
          </div>
          {provider.acceptsVA && (
            <span className="badge bg-green-100 text-green-800">
              <FaCheckCircle className="inline mr-1" />
              Accepts VA Benefits
            </span>
          )}
        </div>

        {provider.rating && provider.rating.count > 0 && (
          <div className="flex items-center mt-4">
            <FaStar className="text-yellow-500 text-xl mr-2" />
            <span className="text-2xl font-bold">{provider.rating.average.toFixed(1)}</span>
            <span className="text-gray-500 ml-2">({provider.rating.count} reviews)</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Info */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Contact Information</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-blue-700 mt-1 mr-3" />
                <div>
                  <p>{provider.address?.street}</p>
                  <p>{provider.address?.city}, {provider.address?.state} {provider.address?.zipCode}</p>
                </div>
              </div>
              {provider.contact?.phone && (
                <div className="flex items-center">
                  <FaPhone className="text-blue-700 mr-3" />
                  <a href={`tel:${provider.contact.phone}`} className="text-blue-700 hover:underline">
                    {provider.contact.phone}
                  </a>
                </div>
              )}
              {provider.contact?.email && (
                <div className="flex items-center">
                  <FaEnvelope className="text-blue-700 mr-3" />
                  <a href={`mailto:${provider.contact.email}`} className="text-blue-700 hover:underline">
                    {provider.contact.email}
                  </a>
                </div>
              )}
              {provider.contact?.website && (
                <div className="flex items-center">
                  <FaGlobe className="text-blue-700 mr-3" />
                  <a href={provider.contact.website} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                    Visit Website
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Specialties */}
          {provider.specialties && provider.specialties.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Specialties</h2>
              <div className="flex flex-wrap gap-2">
                {provider.specialties.map((spec, idx) => (
                  <span key={idx} className="badge bg-blue-100 text-blue-800">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Hours */}
          {provider.hours && (
            <div className="card">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <FaClock className="mr-2" />
                Hours of Operation
              </h2>
              <div className="space-y-2">
                {Object.entries(provider.hours).map(([day, hours]) => (
                  hours.open && (
                    <div key={day} className="flex justify-between">
                      <span className="font-medium capitalize">{day}:</span>
                      <span className="text-gray-600">{hours.open} - {hours.close}</span>
                    </div>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Reviews</h2>
              {user && (
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="btn-primary text-sm"
                >
                  Write a Review
                </button>
              )}
            </div>

            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-gray-50 rounded">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Rating</label>
                  <select
                    value={reviewData.rating}
                    onChange={(e) => setReviewData({...reviewData, rating: parseInt(e.target.value)})}
                    className="input-field"
                  >
                    {[5, 4, 3, 2, 1].map(num => (
                      <option key={num} value={num}>{num} Star{num > 1 && 's'}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Comment</label>
                  <textarea
                    value={reviewData.comment}
                    onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                    className="input-field"
                    rows="4"
                    placeholder="Share your experience..."
                  />
                </div>
                <button type="submit" className="btn-primary">Submit Review</button>
              </form>
            )}

            {provider.reviews && provider.reviews.length > 0 ? (
              <div className="space-y-4">
                {provider.reviews.map((review, idx) => (
                  <div key={idx} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-500">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No reviews yet. Be the first to review!</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/appointments" className="btn-primary w-full text-center block">
                Book Appointment
              </Link>
              {provider.contact?.phone && (
                <a href={`tel:${provider.contact.phone}`} className="btn-secondary w-full text-center block">
                  Call Now
                </a>
              )}
            </div>
          </div>

          {/* Accepted Insurance */}
          <div className="card">
            <h3 className="font-bold mb-4">Accepted Insurance</h3>
            <div className="space-y-2">
              {provider.acceptsVA && (
                <div className="flex items-center text-green-700">
                  <FaCheckCircle className="mr-2" />
                  <span>VA Benefits</span>
                </div>
              )}
              {provider.acceptsTricare && (
                <div className="flex items-center text-green-700">
                  <FaCheckCircle className="mr-2" />
                  <span>TRICARE</span>
                </div>
              )}
              {provider.acceptsInsurance && provider.acceptsInsurance.length > 0 && (
                provider.acceptsInsurance.map((ins, idx) => (
                  <div key={idx} className="flex items-center text-green-700">
                    <FaCheckCircle className="mr-2" />
                    <span>{ins}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetail;

import React, { useState, useEffect } from 'react';
import { Users, Search, ArrowRight, Star } from 'lucide-react';
import videoFile from '../assets/videos/video1.mp4';

const Home = () => {
  const [reviews, setReviews] = useState([]);
  const [reviewStats, setReviewStats] = useState(null);

  // API base URL
  const API_BASE = 'https://talentconnect-xo3u.onrender.com/api';

  useEffect(() => {
    // Fetch reviews and stats
    fetchReviews();
    fetchReviewStats();
  }, []);

  // Fetch reviews from API
  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_BASE}/reviews`);
      const data = await response.json();
      
      if (data.success) {
        setReviews(data.reviews.slice(0, 6));
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  // Fetch review statistics
  const fetchReviewStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/reviews/stats`);
      const data = await response.json();
      
      if (data.success) {
        setReviewStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching review stats:', error);
    }
  };

  // Function to get user initials as fallback for profile image
  const getUserInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  // Function to generate a consistent color based on user name
  const getUserColor = (firstName, lastName) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500',
      'bg-indigo-500', 'bg-red-500', 'bg-yellow-500', 'bg-teal-500'
    ];
    const name = `${firstName}${lastName}`;
    const index = name.length % colors.length;
    return colors[index];
  };

  // Function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };
  
  // Navigate to job seeker registration (existing functionality)
  const navigateToJobSeeker = () => {
    window.location.href = '/register?type=jobseeker';
  };

  // Navigate to browse page (new functionality)
  const navigateToEquipmentFinder = () => {
    window.location.href = '/browse';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Video Background */}
      <div className="h-screen relative overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={videoFile} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Column - Content */}
              <div>
                <h1 className="text-6xl font-bold text-white mb-3">
                  xfinder
                </h1>
                <p className="text-xl text-white/90 mb-12">
                  Your one-stop platform for freelance talent and equipment hire.
                </p>

                {/* Compact Main Container */}
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl">
                  <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                    What would you like to do today?
                  </h2>
                  
                  <div className="space-y-6">
                    {/* List Your Services */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                          <Users className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            List Your Services
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Get hired as a freelancer or list your equipment for rental. Create your public listing in just a few clicks.
                          </p>
                          <button 
                            onClick={navigateToJobSeeker}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center"
                          >
                            Get Started
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Find What You Need */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                          <Search className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            Find What You Need
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Browse our curated database of skilled freelancers and available equipment to find the perfect match for your project.
                          </p>
                          <button 
                            onClick={navigateToEquipmentFinder}
                            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center"
                          >
                            Start Browsing
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Empty (video shows through) */}
              <div></div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What our users say
            </h2>
            <p className="text-xl text-gray-600">
              Real feedback from our community
            </p>
            {reviewStats && (
              <div className="mt-6 flex items-center justify-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{reviewStats.averageRating}</span>
                </div>
                <div className="text-gray-600">
                  Based on {reviewStats.totalReviews} reviews
                </div>
              </div>
            )}
          </div>

          {/* Reviews Grid */}
          {reviews.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  
                  {/* Header with Avatar and Info */}
                  <div className="flex items-start space-x-4 mb-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${getUserColor(review.firstName, review.lastName)}`}>
                      {getUserInitials(review.firstName, review.lastName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 truncate">
                        {review.firstName} {review.lastName}
                      </div>
                      <div className="text-sm text-gray-500 capitalize">
                        {review.userType === 'jobseeker' ? 'Job Seeker' : 'Recruiter'}
                      </div>
                      <div className="text-xs text-gray-400">
                        {formatDate(review.createdAt)}
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                    <span className="ml-2 text-sm font-medium text-gray-600">
                      {review.rating}/5
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {review.title}
                  </h3>

                  {/* Comment */}
                  <p className="text-gray-700 text-sm leading-relaxed line-clamp-4">
                    {review.comment}
                  </p>

                  {/* Category Badge */}
                  <div className="mt-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                      {review.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
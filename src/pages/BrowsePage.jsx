import React from 'react';
import { Home, Building2, Settings, ArrowRight } from 'lucide-react';

const BrowsePage = () => {
  
  const navigateToFreelancers = () => {
    window.location.href = '/freelancers';
  };

  const navigateToEquipment = () => {
    window.location.href = '/equipment';
  };

  const navigateToHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Breadcrumb */}
        <div className="mb-8">
          <button 
            onClick={navigateToHome}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Talent & Equipment
          </h1>
          <p className="text-xl text-gray-600">
            Who are you looking to hire or what do you need to find?
          </p>
        </div>

        {/* Main Content Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Find Freelancers Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Card Image */}
            <div className="h-64 bg-gradient-to-br from-slate-600 to-slate-800 relative overflow-hidden">
              {/* Forest/misty background effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-700/20 to-slate-900/40"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
            </div>
            
            {/* Card Content */}
            <div className="p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Find Freelancers
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Browse our recruiter dashboard to find the perfect talent for your project.
                  </p>
                </div>
              </div>
              
              <button 
                onClick={navigateToFreelancers}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center group"
              >
                Browse Freelancers
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Find Equipment Card */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            {/* Card Image */}
            <div className="h-64 bg-gradient-to-br from-amber-600 to-orange-700 relative overflow-hidden">
              {/* Dandelion/nature background effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-600/20 to-orange-900/40"></div>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zM30 10c0-2.8-2.2-5-5-5s-5 2.2-5 5 2.2 5 5 5 5-2.2 5-5z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
            </div>
            
            {/* Card Content */}
            <div className="p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Settings className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Find Equipment
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Find the right tools and equipment for the job from our listings.
                  </p>
                </div>
              </div>
              
              <button 
                onClick={navigateToEquipment}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center group"
              >
                Browse Equipment
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowsePage;
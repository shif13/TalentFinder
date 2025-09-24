import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, ChevronDown, Zap, Users, MessageCircle, DollarSign, Briefcase, Mail, Linkedin, Github, User, Phone, Star, Award, Clock, Eye, TrendingUp, Code, Database, Layers, BarChart, Settings, Smartphone, Palette, CheckCircle, Send, X } from 'lucide-react';

const RecruitmentToolkit = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [locationSearch, setLocationSearch] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    experience: '',
    availability: '',
    salaryRange: ''
  });
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchType, setSearchType] = useState('general');
  const [searchStats, setSearchStats] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [professionalCategories, setProfessionalCategories] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [emailModal, setEmailModal] = useState({ show: false, candidate: null });
  const [emailForm, setEmailForm] = useState({ subject: '', message: '' });
  const [emailSending, setEmailSending] = useState(false);

  // Load dashboard stats and professional categories on component mount
  useEffect(() => {
    loadDashboardStats();
    loadProfessionalCategories();
  }, []);

  const loadDashboardStats = async () => {
    try {
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/stats');
      const data = await response.json();
      if (data.success) {
        setDashboardStats(data);
      }
    } catch (error) {
      console.warn('Failed to load dashboard stats:', error);
    }
  };

  const loadProfessionalCategories = async () => {
    try {
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/categories');
      const data = await response.json();
      if (data.success) {
        setProfessionalCategories(data.categories);
      }
    } catch (error) {
      console.warn('Failed to load professional categories:', error);
    }
  };

  const getIconComponent = (iconName) => {
    const iconMap = {
      'Code': Code,
      'Database': Database,
      'Layers': Layers,
      'BarChart': BarChart,
      'TrendingUp': TrendingUp,
      'Settings': Settings,
      'Smartphone': Smartphone,
      'Palette': Palette,
      'Users': Users,
      'CheckCircle': CheckCircle,
      'User': User
    };
    const IconComponent = iconMap[iconName] || User;
    return <IconComponent className="w-5 h-5" />;
  };

  const handleGeneralSearch = async () => {
    if (!searchKeyword.trim() && !locationSearch.trim() && !selectedFilters.experience && !selectedFilters.availability) {
      setError('Please enter a search term or select filters');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/jobseekers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobTitle: searchKeyword,
          location: locationSearch,
          ...selectedFilters
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        setCandidates(data.candidates || []);
        setSearchType('general');
        setSearchStats(data.searchCriteria);
      } else {
        setError(data.msg || 'Search failed');
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSkillMatch = async () => {
    if (!skillsInput.trim()) {
      setError('Please enter skills to match');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/match-skills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          skills: skillsInput
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        setCandidates(data.matches || []);
        setSearchType('skills');
        setSearchStats(data.statistics);
      } else {
        setError(data.msg || 'Skill matching failed');
      }
    } catch (error) {
      console.error('Skill match error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSearch = async () => {
    if (!locationSearch.trim()) {
      setError('Please enter a location to search');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/jobseekers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location: locationSearch,
          jobTitle: '',
          ...selectedFilters
        }),
      });
      
      const data = await response.json();
      if (response.ok) {
        setCandidates(data.candidates || []);
        setSearchType('location');
        setSearchStats(data.searchCriteria);
      } else {
        setError(data.msg || 'Location search failed');
      }
    } catch (error) {
      console.error('Location search error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Add this function after the other handler functions
const handleCategorySearch = async (categoryName) => {
  setSearchKeyword(categoryName);
  setLocationSearch('');
  setSelectedFilters({
    experience: '',
    availability: '',
    salaryRange: ''
  });
  setLoading(true);
  setError('');
  
  try {
    const response = await fetch('https://talentconnect-xo3u.onrender.com/api/search/jobseekers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jobTitle: categoryName,
        location: '',
        experience: '',
        availability: '',
        salaryRange: ''
      }),
    });
    
    const data = await response.json();
    if (response.ok) {
      setCandidates(data.candidates || []);
      setSearchType('general');
      setSearchStats(data.searchCriteria);
    } else {
      setError(data.msg || 'Search failed');
    }
  } catch (error) {
    console.error('Category search error:', error);
    setError('Network error. Please check your connection and try again.');
  } finally {
    setLoading(false);
  }
};

  const viewCandidateDetails = async (candidateId) => {
    try {
      const response = await fetch(`https://talentconnect-xo3u.onrender.com/api/search/candidate/${candidateId}`);
      const data = await response.json();
      if (data.success) {
        setSelectedCandidate(data.candidate);
      }
    } catch (error) {
      console.error('Error fetching candidate details:', error);
    }
  };

  const openEmailModal = (candidate) => {
    setEmailModal({ show: true, candidate });
    setEmailForm({
      subject: `Opportunity: ${candidate.title || 'Professional Role'}`,
      message: `Hi ${candidate.firstName},\n\nI found your profile on TalentConnect and I'm interested in discussing a potential opportunity that matches your skills.\n\nWould you be available for a brief conversation?\n\nBest regards`
    });
  };

  
const sendEmail = async () => {
  if (!emailForm.subject.trim() || !emailForm.message.trim()) {
    alert('Please fill in both subject and message');
    return;
  }

  // Basic validation
  if (emailForm.subject.length > 200) {
    alert('Subject must be less than 200 characters');
    return;
  }

  if (emailForm.message.length < 10) {
    alert('Message must be at least 10 characters');
    return;
  }

  if (emailForm.message.length > 5000) {
    alert('Message must be less than 5000 characters');
    return;
  }

  setEmailSending(true);
  
  try {
    // Get auth token if you're using authentication
    const token = localStorage.getItem('authToken'); // Adjust based on your auth system
    
    const headers = {
      'Content-Type': 'application/json'
    };
    
    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch('https://talentconnect-xo3u.onrender.com/api/contact/send-email', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        candidateId: emailModal.candidate.id,
        subject: emailForm.subject.trim(),
        message: emailForm.message.trim()
      }),
    });

    const data = await response.json();
    
    if (response.ok && data.success) {
      alert('Email sent successfully! The candidate will receive your message.');
      setEmailModal({ show: false, candidate: null });
      setEmailForm({ subject: '', message: '' });
      
      // Optional: Track successful contacts
      console.log('Email sent with ID:', data.messageId);
    } else {
      // Handle specific error messages
      const errorMsg = data.msg || 'Failed to send email';
      alert(`Error: ${errorMsg}`);
      
      if (response.status === 401) {
        // Handle authentication error
        console.log('Authentication required');
        // Redirect to login or show auth modal
      } else if (response.status === 404) {
        alert('Candidate not found. They may have been removed from the platform.');
      } else if (response.status === 400) {
        // Validation error - already handled above
        console.error('Validation error:', errorMsg);
      }
    }
  } catch (error) {
    console.error('Email send error:', error);
    
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      alert('Network error. Please check your connection and try again.');
    } else {
      alert('Failed to send email. Please try again later.');
    }
  } finally {
    setEmailSending(false);
  }
};

  const closeEmailModal = () => {
    setEmailModal({ show: false, candidate: null });
    setEmailForm({ subject: '', message: '' });
  };

  const clearSearch = () => {
    setSearchKeyword('');
    setLocationSearch('');
    setSkillsInput('');
    setSelectedFilters({
      experience: '',
      availability: '',
      salaryRange: ''
    });
    setCandidates([]);
    setError('');
    setSearchType('general');
    setSearchStats(null);
  };

  const getMatchScoreColor = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-800 border-green-300';
    if (score >= 60) return 'bg-blue-100 text-blue-800 border-blue-300';
    if (score >= 40) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  return (
    <div className="space-y-8">
    
      {/* Professional Categories Stream */}
<div className="bg-white rounded-2xl shadow-xl p-8">
  <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
    <Users className="w-6 h-6 mr-2 text-purple-600" />
    Professional Categories
  </h2>
  {professionalCategories.length > 0 ? (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {professionalCategories.map((category, index) => (
        <div 
          key={index} 
          onClick={() => handleCategorySearch(category.name)}
          className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-blue-300 cursor-pointer group hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50"
        >
          <div className="flex items-center space-x-3 mb-2">
            <div className="text-blue-600 group-hover:text-purple-600 transition-colors">
              {getIconComponent(category.icon)}
            </div>
            <div className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
              {category.count}
            </div>
          </div>
          <div className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
            {category.name}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="text-center py-8">
      <div className="text-gray-500">Loading professional categories...</div>
    </div>
  )}
  <div className="mt-6 text-center">
    <p className="text-sm text-gray-500">
      Click on any category to search for professionals in that domain
    </p>
  </div>
</div>

      {/* Main Search Section */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Find Talented Professionals</h2>
        </div>
        
        {/* Quick Search Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          <button
            onClick={() => setSearchType('general')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              searchType === 'general' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            General Search
          </button>
          <button
            onClick={() => setSearchType('skills')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              searchType === 'skills' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Skill Matching
          </button>
          <button
            onClick={() => setSearchType('location')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              searchType === 'location' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Location Search
          </button>
        </div>

        {/* Search Inputs */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Title / Keywords
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., React Developer, Designer, Manager"
                onKeyPress={(e) => e.key === 'Enter' && handleGeneralSearch()}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={locationSearch}
                onChange={(e) => setLocationSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., Chennai, Mumbai, Bangalore"
                onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={handleGeneralSearch}
            disabled={loading}
            className={`bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center space-x-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Search className="w-5 h-5" />
            <span>{loading ? 'Searching...' : 'Search Professionals'}</span>
          </button>
          
          <button
            onClick={handleLocationSearch}
            disabled={loading}
            className={`bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200 flex items-center space-x-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <MapPin className="w-5 h-5" />
            <span>Search by Location</span>
          </button>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          <button
            onClick={clearSearch}
            className="px-6 py-3 border border-red-300 text-red-600 rounded-lg font-semibold hover:bg-red-50 transition-colors"
          >
            Clear All
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="p-6 bg-gray-50 rounded-lg border">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Results</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                <select
                  value={selectedFilters.experience}
                  onChange={(e) => setSelectedFilters({...selectedFilters, experience: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any Experience</option>
                  <option value="Entry Level (0-1 years)">Entry Level (0-1 years)</option>
                  <option value="Junior (1-3 years)">Junior (1-3 years)</option>
                  <option value="Mid-Level (3-5 years)">Mid-Level (3-5 years)</option>
                  <option value="Senior (5-8 years)">Senior (5-8 years)</option>
                  <option value="Lead/Expert (8+ years)">Lead/Expert (8+ years)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                <select
                  value={selectedFilters.availability}
                  onChange={(e) => setSelectedFilters({...selectedFilters, availability: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any Availability</option>
                  <option value="available">Available Now</option>
                  <option value="busy">Currently Busy</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expected Salary</label>
                <select
                  value={selectedFilters.salaryRange}
                  onChange={(e) => setSelectedFilters({...selectedFilters, salaryRange: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Any Range</option>
                  <option value="entry">Entry Level ($20k-40k)</option>
                  <option value="mid">Mid Level ($40k-70k)</option>
                  <option value="senior">Senior Level ($70k-100k)</option>
                  <option value="expert">Expert Level ($100k+)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

       {/* AI-Powered Skill Matcher */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <Zap className="w-6 h-6 mr-2 text-purple-600" />
                AI-Powered Skill Matcher
              </h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Required Skills</label>
                <textarea
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows="3"
                  placeholder="e.g., React, TypeScript, Node.js, Project Management, Python, Machine Learning"
                />
                <p className="text-sm text-gray-500 mt-1">Enter skills separated by commas for the best matches.</p>
              </div>
      
              <button
                onClick={handleSkillMatch}
                disabled={loading}
                className={`bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center space-x-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Zap className="w-5 h-5" />
                <span>{loading ? 'Matching...' : 'Find Matching Professionals'}</span>
              </button>
            </div>

      {/* Search Results */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
            <Users className="w-6 h-6 mr-2 text-blue-600" />
            Search Results
          </h2>
          <div className="text-right">
            <span className="text-sm text-gray-500 block">
              {candidates.length} professional{candidates.length !== 1 ? 's' : ''} found
            </span>
            {searchStats && searchType === 'skills' && (
              <span className="text-xs text-purple-600">
                Avg. match: {searchStats.averageMatchScore}%
              </span>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {candidates.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No professionals found</h3>
            <p className="text-gray-500 mb-4">Try different keywords, location, or skills.</p>
            <div className="text-sm text-gray-400">
              <p>Search examples:</p>
              <p>• Location: "Chennai", "Mumbai", "Bangalore"</p>
              <p>• Skills: "React", "Python", "UI/UX Design"</p>
              <p>• Job Title: "Frontend Developer", "Data Analyst"</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {candidates.map((candidate, index) => (
              <div key={candidate.id || index} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-200 hover:border-blue-300">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {candidate.firstName?.[0]}{candidate.lastName?.[0]}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center flex-wrap gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {candidate.firstName} {candidate.lastName}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          candidate.availability === 'available' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {candidate.availability === 'available' ? '✓ Available' : '⏳ Busy'}
                        </span>
                        {candidate.matchScore && (
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getMatchScoreColor(candidate.matchScore)}`}>
                            {candidate.matchScore}% Match
                          </span>
                        )}
                      </div>
                      
                      <p className="text-lg text-gray-700 mb-3 font-medium">
                        {candidate.title || 'Professional'}
                      </p>
                      
                      <div className="flex flex-wrap items-center text-sm text-gray-600 gap-4 mb-4">
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1 text-green-600" />
                          {candidate.location || 'Location not specified'}
                        </span>
                        <span className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1 text-blue-600" />
                          {candidate.experience || 'Experience not specified'}
                        </span>
                        <span className="flex items-center">
                          <Mail className="w-4 h-4 mr-1 text-purple-600" />
                          {candidate.email}
                        </span>
                        {candidate.phone && (
                          <span className="flex items-center">
                            <Phone className="w-4 h-4 mr-1 text-orange-600" />
                            {candidate.phone}
                          </span>
                        )}
                      </div>
                      
                      {candidate.skills && candidate.skills.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Skills:</h4>
                          <div className="flex flex-wrap gap-2">
                            {candidate.skills.slice(0, 8).map((skill, skillIndex) => (
                              <span
                                key={skillIndex}
                                className={`px-3 py-1 text-xs rounded-full font-medium ${
                                  candidate.matchingSkills && candidate.matchingSkills.includes(skill)
                                    ? 'bg-green-100 text-green-700 border border-green-300'
                                    : 'bg-blue-100 text-blue-700'
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                            {candidate.skills.length > 8 && (
                              <span className="px-3 py-1 text-xs rounded-full font-medium bg-gray-100 text-gray-600">
                                +{candidate.skills.length - 8} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-4 text-sm">
                        {candidate.expectedSalary && (
                          <span className="flex items-center text-green-600 font-medium">
                            <DollarSign className="w-4 h-4 mr-1" />
                            {candidate.expectedSalary}
                          </span>
                        )}
                        {candidate.linkedinUrl && (
                          <a
                            href={candidate.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            <Linkedin className="w-4 h-4 mr-1" />
                            LinkedIn
                          </a>
                        )}
                        {candidate.githubUrl && (
                          <a
                            href={candidate.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-gray-700 hover:text-gray-900 hover:underline"
                          >
                            <Github className="w-4 h-4 mr-1" />
                            GitHub
                          </a>
                        )}
                      </div>
                      
                      {candidate.bio && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">About:</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {candidate.bio.length > 200 
                              ? `${candidate.bio.substring(0, 200)}...` 
                              : candidate.bio
                            }
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-3 ml-4">
                    <div className="flex flex-col space-y-2">
                      <button 
                        onClick={() => openEmailModal(candidate)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center space-x-2 whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Contact</span>
                      </button>
                      <button 
                        onClick={() => viewCandidateDetails(candidate.id)}
                        className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium whitespace-nowrap flex items-center space-x-2"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {candidates.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-4">
              Found {candidates.length} matching professional{candidates.length !== 1 ? 's' : ''}
              {searchType === 'skills' && skillsInput && (
                <span className="block mt-1">
                  Searching for: <strong>{skillsInput}</strong>
                </span>
              )}
              {searchType === 'location' && locationSearch && (
                <span className="block mt-1">
                  Location: <strong>{locationSearch}</strong>
                </span>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Email Modal */}
      {emailModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                  <Send className="w-6 h-6 mr-2 text-blue-600" />
                  Contact Professional
                </h2>
                <button
                  onClick={closeEmailModal}
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Sending email to: <strong>{emailModal.candidate?.firstName} {emailModal.candidate?.lastName}</strong> ({emailModal.candidate?.email})
              </p>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    value={emailForm.subject}
                    onChange={(e) => setEmailForm({...emailForm, subject: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter email subject..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    value={emailForm.message}
                    onChange={(e) => setEmailForm({...emailForm, message: e.target.value})}
                    rows="8"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Write your message here..."
                  />
                </div>
                
                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    onClick={closeEmailModal}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    disabled={emailSending}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={sendEmail}
                    disabled={emailSending || !emailForm.subject.trim() || !emailForm.message.trim()}
                    className={`px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2 ${
                      emailSending || !emailForm.subject.trim() || !emailForm.message.trim() 
                        ? 'opacity-50 cursor-not-allowed' 
                        : ''
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>{emailSending ? 'Sending...' : 'Send Email'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Candidate Details Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Candidate Details</h2>
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">
                  {selectedCandidate.firstName?.[0]}{selectedCandidate.lastName?.[0]}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    {selectedCandidate.firstName} {selectedCandidate.lastName}
                  </h3>
                  <p className="text-lg text-gray-600 mb-2">{selectedCandidate.title}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedCandidate.location}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {selectedCandidate.experience}
                    </span>
                  </div>
                </div>
              </div>
              
              {selectedCandidate.bio && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">About</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedCandidate.bio}</p>
                </div>
              )}
              
              {selectedCandidate.skills && selectedCandidate.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => {
                    setSelectedCandidate(null);
                    openEmailModal(selectedCandidate);
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Send Email</span>
                </button>
                {selectedCandidate.linkedinUrl && (
                  <a
                    href={selectedCandidate.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {selectedCandidate.githubUrl && (
                  <a
                    href={selectedCandidate.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center space-x-2"
                  >
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecruitmentToolkit;
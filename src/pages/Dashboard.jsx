import React, { useState, useEffect } from 'react';
import { 
  User, Edit3, Save, X, Upload, FileText, Award, MapPin, Phone, Mail, 
  Briefcase, DollarSign, Link, Calendar, CheckCircle, AlertCircle, 
  Loader, Eye, EyeOff, Plus, Github, Linkedin, Building, MessageCircle, Star
} from 'lucide-react';
import ReviewSystem from '../components/ReviewComponent';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [showReviews, setShowReviews] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    phone: '',
    location: '',
    title: '',
    experience: '',
    skills: [],
    skillInput: '',
    expectedSalary: '',
    linkedinUrl: '',
    githubUrl: '',
    bio: '',
    availability: 'available'
  });
  
  const [files, setFiles] = useState({
    cvFile: null,
    certificateFiles: []
  });

  // API base URL
  //const API_BASE = 'http://localhost:5550/api';
  const API_BASE = 'https://talentconnect-xo3u.onrender.com/api'

  // Experience and salary options (same as JobSeekerForm)
  const experienceOptions = [
    'Entry Level (0-1 years)',
    'Junior (1-3 years)',
    'Mid-Level (3-5 years)',
    'Senior (5-8 years)',
    'Lead/Expert (8+ years)'
  ];

  const salaryRanges = [
    '$20,000 - $40,000',
    '$40,000 - $60,000',
    '$60,000 - $80,000',
    '$80,000 - $100,000',
    '$100,000 - $120,000',
    '$120,000+'
  ];

  const getAuthToken = () => {
    return localStorage.getItem('authToken') || localStorage.getItem('token');
  };

  // Validation function
  const validateField = (name, value) => {
    const errors = { ...validationErrors };
    
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) {
          errors[name] = 'This field is required';
        } else if (value.trim().length < 2) {
          errors[name] = 'Must be at least 2 characters';
        } else if (value.trim().length > 50) {
          errors[name] = 'Must be less than 50 characters';
        } else {
          delete errors[name];
        }
        break;
      
      case 'userName':
        if (!value.trim()) {
          errors[name] = 'Username is required';
        } else if (value.length < 3) {
          errors[name] = 'Username must be at least 3 characters';
        } else if (value.length > 30) {
          errors[name] = 'Username must be less than 30 characters';
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          errors[name] = 'Username can only contain letters, numbers, and underscores';
        } else {
          delete errors[name];
        }
        break;
      
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          errors[name] = 'Email is required';
        } else if (!emailRegex.test(value)) {
          errors[name] = 'Please enter a valid email address';
        } else {
          delete errors[name];
        }
        break;
      
      default:
        break;
    }
    
    setValidationErrors(errors);
  };

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const token = getAuthToken();
      
      if (!token) {
        setError('Please log in to access your dashboard');
        return;
      }

      const response = await fetch(`${API_BASE}/dashboard/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setProfile(data.profile);
        
        // Process skills array
        let skillsArray = [];
        if (data.profile?.skills) {
          if (Array.isArray(data.profile.skills)) {
            skillsArray = data.profile.skills;
          } else if (typeof data.profile.skills === 'string') {
            try {
              skillsArray = JSON.parse(data.profile.skills);
            } catch {
              skillsArray = data.profile.skills.split(',').map(s => s.trim()).filter(s => s);
            }
          }
        }

        setFormData({
          firstName: data.user.firstName || '',
          lastName: data.user.lastName || '',
          userName: data.user.userName || '',
          email: data.user.email || '',
          phone: data.user.phone || '',
          location: data.user.location || '',
          title: data.profile?.title || '',
          experience: data.profile?.experience || '',
          skills: skillsArray,
          skillInput: '',
          expectedSalary: data.profile?.expectedSalary || '',
          linkedinUrl: data.profile?.linkedinUrl || '',
          githubUrl: data.profile?.githubUrl || '',
          bio: data.profile?.bio || '',
          availability: data.profile?.availability || 'available'
        });
      } else {
        setError(data.msg || 'Failed to fetch profile');
        if (response.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('token');
        }
      }
    } catch (err) {
      console.error('Profile fetch error:', err);
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear messages
    if (error) setError('');
    if (success) setSuccess('');
    
    // Validate critical fields
    if (['firstName', 'lastName', 'userName', 'email'].includes(name)) {
      setTimeout(() => validateField(name, value), 300);
    }
  };

  // Skills management
  const addSkill = () => {
    const skill = formData.skillInput.trim();
    if (skill && !formData.skills.includes(skill) && formData.skills.length < 20) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill],
        skillInput: ''
      }));
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleKeyDown = (e) => {
    if (e.target.name === 'skillInput' && (e.key === 'Enter' || e.key === ',')) {
      e.preventDefault();
      addSkill();
    }
  };

  const handleSkillBlur = () => {
    if (formData.skillInput.trim()) {
      addSkill();
    }
  };

  // File handling
  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    if (name === 'cvFile') {
      const file = fileList[0];
      if (file && file.size > 5 * 1024 * 1024) {
        setError('CV file must be less than 5MB');
        return;
      }
      setFiles(prev => ({ ...prev, cvFile: file }));
    } else if (name === 'certificateFiles') {
      const fileArray = Array.from(fileList);
      const totalSize = fileArray.reduce((sum, file) => sum + file.size, 0);
      if (totalSize > 10 * 1024 * 1024) {
        setError('Total certificate files must be less than 10MB');
        return;
      }
      setFiles(prev => ({ ...prev, certificateFiles: fileArray }));
    }
  };

  // Update profile
  const updateProfile = async () => {
    try {
      setSaving(true);
      setError('');
      setSuccess('');
      
      const token = getAuthToken();
      const formDataToSend = new FormData();

      // Add text fields
      Object.keys(formData).forEach(key => {
        if (key !== 'skillInput') {
          if (key === 'skills') {
            formDataToSend.append(key, JSON.stringify(formData.skills));
          } else if (formData[key] !== null && formData[key] !== undefined) {
            formDataToSend.append(key, formData[key]);
          }
        }
      });

      // Add files
      if (files.cvFile) {
        formDataToSend.append('cvFile', files.cvFile);
      }
      if (files.certificateFiles.length > 0) {
        files.certificateFiles.forEach(file => {
          formDataToSend.append('certificateFiles', file);
        });
      }

      const response = await fetch(`${API_BASE}/dashboard/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Profile updated successfully!');
        setIsEditing(false);
        fetchProfile();
        setFiles({ cvFile: null, certificateFiles: [] });
        setValidationErrors({});
        // Clear file inputs
        document.querySelectorAll('input[type="file"]').forEach(input => input.value = '');
      } else {
        setError(data.msg || 'Failed to update profile');
        if (response.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('token');
        }
      }
    } catch (err) {
      console.error('Update error:', err);
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setIsEditing(false);
    setFiles({ cvFile: null, certificateFiles: [] });
    setValidationErrors({});
    setError('');
    setSuccess('');
    fetchProfile(); // Reset form data
    // Clear file inputs
    document.querySelectorAll('input[type="file"]').forEach(input => input.value = '');
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  // Navigate to home
  const navigateToHome = () => {
    window.location.href = '/';
  };

  const getInputClassName = (fieldName) => {
    const baseClass = "w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-colors";
    if (validationErrors[fieldName]) {
      return `${baseClass} border-red-300 focus:ring-red-500 bg-red-50`;
    }
    return `${baseClass} border-gray-300 focus:ring-blue-500`;
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full mx-4">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">Access Denied</h2>
          <p className="text-gray-600 text-center mb-8">{error}</p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Modern Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <button 
                onClick={navigateToHome}
                className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 cursor-pointer"
                title="Go to Home"
              >
                <User className="w-8 h-8 text-white" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Dashboard
                </h1>
                <p className="text-gray-600">
                  Welcome back, <span className="font-semibold text-gray-800">{user?.firstName}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2 ${
                profile?.availability === 'available' 
                  ? 'bg-green-100 text-green-800 border border-green-200' 
                  : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
              }`}>
                <CheckCircle className="w-4 h-4" />
                <span>{profile?.availability === 'available' ? 'Available' : 'Busy'}</span>
              </span>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Edit3 className="w-5 h-5 mr-2" />
                  Edit Profile
                </button>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <X className="w-5 h-5 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8 shadow-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-red-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-800">Error</p>
                <p className="text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8 shadow-lg">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-800">Success</p>
                <p className="text-green-700 mt-1">{success}</p>
              </div>
            </div>
          </div>
        )}

        {isEditing ? (
          // Edit Mode - Using JobSeekerForm style
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Edit Your Profile</h2>
              <p className="text-gray-600">Update your information and preferences</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              {/* Basic Information */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Basic Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={getInputClassName('firstName')}
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    {validationErrors.firstName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {validationErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={getInputClassName('lastName')}
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                    {validationErrors.lastName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {validationErrors.lastName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="userName"
                        value={formData.userName}
                        onChange={handleInputChange}
                        className={getInputClassName('userName')}
                        placeholder="Choose a unique username"
                        required
                      />
                    </div>
                    {validationErrors.userName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {validationErrors.userName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={getInputClassName('email')}
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                    {validationErrors.email && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {validationErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Your contact number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="City, State/Country"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
                  Professional Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Professional Title</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., Senior Frontend Developer"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select experience level</option>
                      {experienceOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Skills {formData.skills.length > 0 && <span className="text-sm text-gray-500">({formData.skills.length}/20)</span>}
                    </label>
                    <div className="border border-gray-300 rounded-lg p-3 min-h-[60px] focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                      {formData.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-2">
                          {formData.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2 hover:bg-blue-200 transition-colors"
                            >
                              {skill}
                              <button
                                type="button"
                                onClick={() => removeSkill(skill)}
                                className="text-blue-600 hover:text-blue-800 font-bold hover:bg-blue-300 rounded-full w-4 h-4 flex items-center justify-center"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          name="skillInput"
                          value={formData.skillInput}
                          onChange={handleInputChange}
                          onKeyDown={handleKeyDown}
                          onBlur={handleSkillBlur}
                          className="flex-1 border-none outline-none bg-transparent"
                          placeholder={formData.skills.length === 0 ? "Type skills and press Enter or comma to add" : "Add another skill..."}
                          disabled={formData.skills.length >= 20}
                        />
                        {formData.skillInput.trim() && (
                          <button
                            type="button"
                            onClick={addSkill}
                            className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-100 rounded"
                            disabled={formData.skills.length >= 20}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Salary</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <select
                        name="expectedSalary"
                        value={formData.expectedSalary}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                      >
                        <option value="">Select salary range</option>
                        {salaryRanges.map(range => (
                          <option key={range} value={range}>{range}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                    <div className="flex items-center space-x-6 pt-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="availability"
                          value="available"
                          checked={formData.availability === 'available'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm font-medium text-gray-700 flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                          Available
                        </span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="availability"
                          value="busy"
                          checked={formData.availability === 'busy'}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm font-medium text-gray-700 flex items-center">
                          <Calendar className="w-4 h-4 text-orange-600 mr-1" />
                          Busy
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn Profile</label>
                    <div className="relative">
                      <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="url"
                        name="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GitHub Profile</label>
                    <div className="relative">
                      <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="url"
                        name="githubUrl"
                        value={formData.githubUrl}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Professional Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows="4"
                    maxLength="1000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Tell us about yourself, your experience, and what you're looking for... (max 1000 characters)"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-gray-500">
                      Share your story, highlight your achievements, and describe your career goals.
                    </p>
                    <span className="text-sm text-gray-400">
                      {formData.bio.length}/1000
                    </span>
                  </div>
                </div>
              </div>

              {/* File Upload Section */}
              <div className="bg-purple-50 rounded-xl p-6">
                <h4 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                  <Upload className="w-5 h-5 mr-2 text-purple-600" />
                  Upload Documents
                </h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      Resume/CV (PDF, max 5MB)
                    </label>
                    <input
                      type="file"
                      name="cvFile"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                    {files.cvFile && (
                      <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Selected: {files.cvFile.name} ({(files.cvFile.size / 1024 / 1024).toFixed(2)} MB)
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <Award className="w-4 h-4 mr-1" />
                      Certificates (PDF, JPG, PNG, max 10MB total)
                    </label>
                    <input
                      type="file"
                      name="certificateFiles"
                      accept=".pdf,.jpg,.jpeg,.png"
                      multiple
                      onChange={handleFileChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                    {files.certificateFiles.length > 0 && (
                      <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {files.certificateFiles.length} certificate{files.certificateFiles.length !== 1 ? 's' : ''} selected
                          ({(files.certificateFiles.reduce((sum, file) => sum + file.size, 0) / 1024 / 1024).toFixed(2)} MB total)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button
                  type="button"
                  onClick={updateProfile}
                  disabled={saving || Object.keys(validationErrors).length > 0}
                  className={`flex-1 py-4 px-8 rounded-lg text-white font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                    saving || Object.keys(validationErrors).length > 0
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
                  }`}
                >
                  {saving ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={cancelEdit}
                  disabled={saving}
                  className="flex-1 sm:flex-initial px-8 py-4 border-2 border-gray-300 text-gray-700 bg-gray-50 rounded-lg font-semibold hover:bg-gray-100 hover:border-gray-400 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <X className="w-5 h-5" />
                  <span>Cancel</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          // View Mode - Modern Card Layout
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Profile Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information Card */}
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200/50 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg mr-3">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Full Name</label>
                      <p className="text-xl font-semibold text-gray-900 mt-1">
                        {user?.firstName} {user?.lastName}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Username</label>
                      <p className="text-lg text-gray-800 mt-1">@{user?.userName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                        <Mail className="w-4 h-4 mr-1" />
                        Email
                      </label>
                      <p className="text-lg text-gray-800 mt-1 break-all">{user?.email}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        Phone
                      </label>
                      <p className="text-lg text-gray-800 mt-1">
                        {user?.phone || <span className="text-gray-500 italic">Not provided</span>}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        Location
                      </label>
                      <p className="text-lg text-gray-800 mt-1">
                        {user?.location || <span className="text-gray-500 italic">Not provided</span>}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Information Card */}
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200/50 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                  <div className="bg-gradient-to-r from-green-600 to-blue-600 p-2 rounded-lg mr-3">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  Professional Profile
                </h2>

                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Job Title</label>
                      <p className="text-xl font-semibold text-gray-900 mt-2">
                        {profile?.title || <span className="text-gray-500 italic font-normal">Not specified</span>}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Experience Level</label>
                      <p className="text-lg text-gray-800 mt-2">
                        {profile?.experience || <span className="text-gray-500 italic">Not specified</span>}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 block">Skills</label>
                    {profile?.skills && profile.skills.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {profile.skills.map((skill, index) => (
                          <span key={index} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800 rounded-full text-sm font-medium border border-blue-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No skills listed</p>
                    )}
                  </div>

                  {profile?.bio && (
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 block">Professional Bio</label>
                      <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl">
                        {profile.bio}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        Expected Salary
                      </label>
                      <p className="text-lg font-semibold text-green-700 mt-2">
                        {profile?.expectedSalary || <span className="text-gray-500 italic font-normal">Not specified</span>}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Availability
                      </label>
                      <p className="mt-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          profile?.availability === 'available' 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        }`}>
                          {profile?.availability === 'available' ? 'Available for opportunities' : 'Currently busy'}
                        </span>
                      </p>
                    </div>
                  </div>

                  {(profile?.linkedinUrl || profile?.githubUrl) && (
                    <div>
                      <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 block">Professional Links</label>
                      <div className="flex flex-wrap gap-4">
                        {profile.linkedinUrl && (
                          <a 
                            href={profile.linkedinUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <Linkedin className="w-4 h-4 mr-2" />
                            LinkedIn Profile
                          </a>
                        )}
                        {profile.githubUrl && (
                          <a 
                            href={profile.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            GitHub Profile
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Documents Card */}
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200/50 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg mr-3">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  Documents
                </h3>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">CV/Resume</label>
                    {profile?.cvFilePath ? (
                      <a 
                        href={`https://talentconnect-xo3u.onrender.com/${profile.cvFilePath}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors group"
                      >
                        <FileText className="w-5 h-5 text-blue-600 mr-3" />
                        <span className="text-blue-700 font-medium group-hover:text-blue-800">View CV</span>
                      </a>
                    ) : (
                      <p className="text-gray-500 italic p-3 bg-gray-50 rounded-lg">No CV uploaded</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                      <Award className="w-4 h-4 mr-1" />
                      Certificates
                    </label>
                    {profile?.certificatesPath?.length > 0 ? (
                      <div className="space-y-2">
                        {profile.certificatesPath.map((cert, index) => (
                          <a 
                            key={index} 
                            href={`https://talentconnect-xo3u.onrender.com/${cert}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
                          >
                            <Award className="w-5 h-5 text-green-600 mr-3" />
                            <span className="text-green-700 font-medium group-hover:text-green-800">
                              Certificate {index + 1}
                            </span>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic p-3 bg-gray-50 rounded-lg">No certificates uploaded</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Account Information Card */}
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200/50 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg mr-3">
                    <Building className="w-5 h-5 text-white" />
                  </div>
                  Account Details
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-500">User Type:</span>
                    <span className="font-semibold text-gray-800 capitalize">{user?.userType}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-500">Member Since:</span>
                    <span className="font-semibold text-gray-800">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-500">Last Updated:</span>
                    <span className="font-semibold text-gray-800">
                      {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              
{/* Reviews Card */}
<div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200/50 p-6">
  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
    <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-2 rounded-lg mr-3">
      <MessageCircle className="w-5 h-5 text-white" />
    </div>
    Share Your Experience
  </h3>
  
  <p className="text-gray-600 mb-4 text-sm">
    Help others by sharing your experience with TalentConnect
  </p>
  
  <button
    onClick={() => setShowReviews(true)}
    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold flex items-center justify-center space-x-2"
  >
    <Star className="w-5 h-5" />
    <span>Write Review</span>
  </button>
</div>

{/* Reviews Modal */}
{showReviews && (
  <ReviewSystem
    isModal={true}
    onClose={() => setShowReviews(false)}
    currentUser={user}
  />
)}

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
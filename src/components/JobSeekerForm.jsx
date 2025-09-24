import React, { useState } from 'react';
import { 
  User, Mail, Lock, MapPin, Phone, Briefcase, DollarSign, 
  Github, Linkedin, FileText, Upload, Calendar, AlertCircle,
  CheckCircle, Eye, EyeOff, Plus, X, LogIn, Sparkles, Target,
  Zap, Award, Globe
} from 'lucide-react';

const JobSeekerForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: '',
    title: '',
    experience: '',
    skills: [], 
    expectedSalary: '',
    linkedinUrl: '',
    githubUrl: '',
    bio: '',
    availability: 'available'
  });

  const [skillInput, setSkillInput] = useState('');
  const [cvFile, setCvFile] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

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

  const validateField = (name, value) => {
    const errors = { ...validationErrors };
    
    switch (name) {
      case 'firstName':
      case 'lastName':
      
        if (!value.trim()) {
          errors[name] = 'This field is required';
        } else if (value.trim().length < 1) {
          errors[name] = 'Must be at least 1 character';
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
      
      case 'password':
        if (!value) {
          errors[name] = 'Password is required';
        } else if (value.length < 6) {
          errors[name] = 'Password must be at least 6 characters';
        } else {
          delete errors[name];
        }
        break;
      
      case 'confirmPassword':
        if (!value) {
          errors[name] = 'Please confirm your password';
        } else if (value !== formData.password) {
          errors[name] = 'Passwords do not match';
        } else {
          delete errors[name];
        }
        break;
      
      default:
        break;
    }
    
    setValidationErrors(errors);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (error) setError('');
    if (success) setSuccess('');
    
    if (['firstName', 'lastName', 'userName', 'email', 'password', 'confirmPassword'].includes(name)) {
      setTimeout(() => validateField(name, value), 300);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      return;
    }
    
    if (e.target.name === 'skillInput' && (e.key === 'Enter' || e.key === ',')) {
      e.preventDefault();
      addSkill();
      return;
    }
    
    if (e.key === 'Enter' && e.target.type !== 'submit' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      
      const form = e.target.form;
      const focusableElements = form.querySelectorAll(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])'
      );
      
      const currentIndex = Array.from(focusableElements).indexOf(e.target);
      const nextElement = focusableElements[currentIndex + 1];
      
      if (nextElement) {
        nextElement.focus();
      }
    }
  };

  const handleSkillInputChange = (e) => {
    setSkillInput(e.target.value);
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (skill && !formData.skills.includes(skill) && formData.skills.length < 20) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSkillBlur = () => {
    if (skillInput.trim()) {
      addSkill();
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'cvFile') {
      const file = files[0];
      if (file && file.size > 5 * 1024 * 1024) {
        setError('CV file must be less than 5MB');
        return;
      }
      setCvFile(file);
    } else if (name === 'certificateFiles') {
      const fileArray = Array.from(files);
      const totalSize = fileArray.reduce((sum, file) => sum + file.size, 0);
      if (totalSize > 10 * 1024 * 1024) {
        setError('Total certificate files must be less than 10MB');
        return;
      }
      setCertificates(fileArray);
    }
  };

  const validateForm = () => {
    const requiredFields = ['firstName', 'lastName', 'userName', 'email', 'password', 'confirmPassword'];
    const errors = {};
    
    requiredFields.forEach(field => {
      if (!formData[field] || !formData[field].trim()) {
        errors[field] = 'This field is required';
      }
    });
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (formData.password && formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (formData.linkedinUrl && formData.linkedinUrl.trim() && !isValidUrl(formData.linkedinUrl)) {
      errors.linkedinUrl = 'Please enter a valid LinkedIn URL';
    }
    
    if (formData.githubUrl && formData.githubUrl.trim() && !isValidUrl(formData.githubUrl)) {
      errors.githubUrl = 'Please enter a valid GitHub URL';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Form submission started explicitly by user');
    
    setError('');
    setSuccess('');

    if (!validateForm()) {
      setError('Please fix the errors below');
      return;
    }

    if (loading) {
      console.log('Already processing, ignoring duplicate submission');
      return;
    }

    if (skillInput.trim()) {
      addSkill();
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key !== 'confirmPassword') {
          if (key === 'skills') {
            formDataToSend.append(key, JSON.stringify(formData.skills));
          } else {
            formDataToSend.append(key, formData[key] || '');
          }
        }
      });

      formDataToSend.append('userType', 'jobseeker');

      if (cvFile) formDataToSend.append('cvFile', cvFile);
      if (certificates.length > 0) {
        certificates.forEach((file) => formDataToSend.append('certificateFiles', file));
      }

      console.log('Sending registration request...');
      
      const response = await fetch('https://talentconnect-xo3u.onrender.com/api/register', {
        method: 'POST',
        body: formDataToSend
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      const result = await response.json();
      console.log('Registration successful:', result);
      
      setSuccess('Registration successful! Welcome to TalentConnect!');
      resetForm();

    } catch (error) {
      console.error('Registration error:', error);

      if (error.response?.status === 409) {
        setError(error.response.data?.msg || 'This email or username already exists.');
      } else if (error.response?.status === 400) {
        setError(error.response.data?.msg || 'Invalid data submitted. Please check your inputs.');
      } else if (error.code === 'ECONNABORTED') {
        setError('Request timed out. Please try again.');
      } else if (error.code === 'ERR_NETWORK') {
        setError('Network error. Please check your connection.');
      } else {
        setError('Registration failed. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      userName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      location: '',
      title: '',
      experience: '',
      skills: [],
      expectedSalary: '',
      linkedinUrl: '',
      githubUrl: '',
      bio: '',
      availability: 'available'
    });
    setSkillInput('');
    setCvFile(null);
    setCertificates([]);
    setValidationErrors({});
    document.querySelectorAll('input[type="file"]').forEach(input => input.value = '');
  };

  const clearForm = () => {
    resetForm();
    setError('');
    setSuccess('');
  };

  const calculateProgress = () => {
    const requiredFields = ['firstName', 'lastName', 'userName', 'email', 'password'];
    const optionalFields = ['phone', 'location', 'title', 'experience', 'expectedSalary', 'linkedinUrl', 'githubUrl', 'bio'];
    
    let filledCount = 0;
    const totalFields = requiredFields.length + optionalFields.length + 2;
    
    requiredFields.forEach(field => {
      if (formData[field] && formData[field].trim()) filledCount++;
    });
    
    optionalFields.forEach(field => {
      if (formData[field] && formData[field].trim()) filledCount++;
    });
    
    if (formData.skills.length > 0) filledCount++;
    filledCount++;
    
    return Math.round((filledCount / totalFields) * 100);
  };

  const getInputClassName = (fieldName) => {
    const baseClass = "w-full pl-12 pr-4 py-4 border-2 rounded-2xl focus:ring-4 focus:ring-opacity-20 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm";
    if (validationErrors[fieldName]) {
      return `${baseClass} border-red-300 focus:ring-red-500 bg-red-50/80`;
    }
    return `${baseClass} border-gray-200 focus:ring-violet-500 focus:border-violet-400 hover:border-gray-300`;
  };

  const progressPercentage = calculateProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/50 to-cyan-50 p-4">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-violet-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-400/10 to-violet-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">

        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="space-y-8" noValidate>
          {/* Basic Information */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-lg">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Personal Details</h3>
                <p className="text-gray-600">Tell us about yourself</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  First Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={getInputClassName('firstName')}
                    placeholder="Enter your first name"
                    required
                    tabIndex={1}
                  />
                </div>
                {validationErrors.firstName && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={getInputClassName('lastName')}
                    placeholder="Enter your last name"
                    required
                    tabIndex={2}
                  />
                </div>
                {validationErrors.lastName && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.lastName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Username <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Target className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="text"
                    name="userName"
                    value={formData.userName}
                    onChange={handleInputChange}
                    className={getInputClassName('userName')}
                    placeholder="Choose a unique username"
                    required
                    tabIndex={3}
                  />
                </div>
                {validationErrors.userName && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.userName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={getInputClassName('email')}
                    placeholder="Enter your email address"
                    required
                    tabIndex={4}
                  />
                </div>
                {validationErrors.email && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={getInputClassName('password')}
                    placeholder="Create a secure password"
                    required
                    minLength="6"
                    tabIndex={5}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-violet-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {validationErrors.password && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.password}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={getInputClassName('confirmPassword')}
                    placeholder="Confirm your password"
                    required
                    tabIndex={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-violet-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {validationErrors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {validationErrors.confirmPassword}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-500 focus:ring-opacity-20 focus:border-violet-400 transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                    placeholder="Your contact number"
                    tabIndex={7}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-400 w-5 h-5" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-500 focus:ring-opacity-20 focus:border-violet-400 transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                    placeholder="City, State/Country"
                    tabIndex={8}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-lg">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Professional Profile</h3>
                <p className="text-gray-600">Showcase your expertise</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Professional Title</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                    placeholder="e.g., Senior Frontend Developer"
                    tabIndex={9}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Experience Level</label>
                <div className="relative">
                  <Award className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5 z-10" />
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 text-gray-900 bg-white/80 backdrop-blur-sm hover:border-gray-300 appearance-none"
                    tabIndex={10}
                  >
                    <option value="">Select experience level</option>
                    {experienceOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Skills {formData.skills.length > 0 && <span className="text-sm text-gray-500">({formData.skills.length}/20)</span>}
                </label>
                <div className="border-2 border-gray-200 rounded-2xl p-4 min-h-[80px] focus-within:ring-4 focus-within:ring-cyan-500 focus-within:ring-opacity-20 focus-within:border-cyan-400 transition-all duration-300 bg-white/80 backdrop-blur-sm hover:border-gray-300">
                  {formData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-3 mb-3">
                      {formData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                        >
                          <Zap className="w-3 h-3" />
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="text-white hover:text-red-200 font-bold hover:bg-white/20 rounded-full w-5 h-5 flex items-center justify-center transition-all duration-200"
                            tabIndex={-1}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      name="skillInput"
                      value={skillInput}
                      onChange={handleSkillInputChange}
                      onBlur={handleSkillBlur}
                      className="flex-1 border-none outline-none bg-transparent text-gray-900 placeholder-gray-400 text-lg"
                      placeholder={formData.skills.length === 0 ? "Type skills and press Enter (e.g., React, Node.js, Python)" : "Add another skill..."}
                      disabled={formData.skills.length >= 20}
                      tabIndex={11}
                    />
                    {skillInput.trim() && (
                      <button
                        type="button"
                        onClick={addSkill}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                        disabled={formData.skills.length >= 20}
                        tabIndex={-1}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2 flex items-center">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Add up to 20 skills to showcase your expertise
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Expected Salary</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5 z-10" />
                  <select
                    name="expectedSalary"
                    value={formData.expectedSalary}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 text-gray-900 bg-white/80 backdrop-blur-sm hover:border-gray-300 appearance-none"
                    tabIndex={12}
                  >
                    <option value="">Select salary range</option>
                    {salaryRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Availability Status</label>
                <div className="flex items-center space-x-8 pt-2">
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="availability"
                      value="available"
                      checked={formData.availability === 'available'}
                      onChange={handleInputChange}
                      className="sr-only"
                      tabIndex={13}
                    />
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 transition-all duration-200 ${
                      formData.availability === 'available' 
                        ? 'border-green-500 bg-green-500' 
                        : 'border-gray-300 group-hover:border-green-400'
                    }`}>
                      {formData.availability === 'available' && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      Available Now
                    </span>
                  </label>
                  <label className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="availability"
                      value="busy"
                      checked={formData.availability === 'busy'}
                      onChange={handleInputChange}
                      className="sr-only"
                      tabIndex={14}
                    />
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 transition-all duration-200 ${
                      formData.availability === 'busy' 
                        ? 'border-orange-500 bg-orange-500' 
                        : 'border-gray-300 group-hover:border-orange-400'
                    }`}>
                      {formData.availability === 'busy' && <Calendar className="w-4 h-4 text-white" />}
                    </div>
                    <span className="text-sm font-medium text-gray-700 flex items-center">
                      <Calendar className="w-4 h-4 text-orange-600 mr-2" />
                      Currently Busy
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">LinkedIn Profile</label>
                <div className="relative">
                  <Linkedin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                  <input
                    type="url"
                    name="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                    placeholder="https://linkedin.com/in/yourprofile"
                    tabIndex={15}
                  />
                </div>
                {validationErrors.linkedinUrl && (
                  <p className="mt-2 text-sm text-red-600">{validationErrors.linkedinUrl}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">GitHub Profile</label>
                <div className="relative">
                  <Github className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                  <input
                    type="url"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                    placeholder="https://github.com/yourusername"
                    tabIndex={16}
                  />
                </div>
                {validationErrors.githubUrl && (
                  <p className="mt-2 text-sm text-red-600">{validationErrors.githubUrl}</p>
                )}
              </div>
            </div>

            <div className="mt-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Professional Bio</label>
              <div className="relative">
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="5"
                  maxLength="1000"
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-20 focus:border-cyan-400 transition-all duration-300 resize-none text-gray-900 placeholder-gray-400 bg-white/80 backdrop-blur-sm hover:border-gray-300"
                  placeholder="Share your professional story, highlight your achievements, and describe what makes you unique..."
                  tabIndex={17}
                />
                <div className="absolute bottom-3 right-4 text-sm text-gray-400">
                  {formData.bio.length}/1000
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2 flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                Tell your story and stand out to potential employers
              </p>
            </div>
          </div>

          {/* File Upload Section */}
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-lg">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Documents & Certificates</h3>
                <p className="text-gray-600">Upload your professional documents</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  <FileText className="w-4 h-4 inline mr-2" />
                  Resume/CV (PDF, max 5MB)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    name="cvFile"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-2xl focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-20 focus:border-emerald-400 transition-all duration-300 file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-emerald-500 file:to-teal-600 file:text-white hover:file:shadow-lg file:transition-all file:duration-200 bg-white/80 backdrop-blur-sm hover:border-emerald-300"
                    tabIndex={18}
                  />
                </div>
                {cvFile && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl">
                    <p className="text-sm text-emerald-700 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span className="font-semibold">Selected:</span> {cvFile.name} 
                      <span className="ml-2 text-emerald-600">({(cvFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </p>
                  </div>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  <Award className="w-4 h-4 inline mr-2" />
                  Certificates (PDF, JPG, PNG, max 10MB total)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    name="certificateFiles"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    onChange={handleFileChange}
                    className="w-full px-6 py-4 border-2 border-dashed border-gray-300 rounded-2xl focus:ring-4 focus:ring-emerald-500 focus:ring-opacity-20 focus:border-emerald-400 transition-all duration-300 file:mr-4 file:py-2 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-emerald-500 file:to-teal-600 file:text-white hover:file:shadow-lg file:transition-all file:duration-200 bg-white/80 backdrop-blur-sm hover:border-emerald-300"
                    tabIndex={19}
                  />
                </div>
                {certificates.length > 0 && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl">
                    <p className="text-sm text-emerald-700 flex items-center mb-3">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span className="font-semibold">{certificates.length} certificate{certificates.length !== 1 ? 's' : ''} selected</span>
                      <span className="ml-2 text-emerald-600">({(certificates.reduce((sum, file) => sum + file.size, 0) / 1024 / 1024).toFixed(2)} MB total)</span>
                    </p>
                    <div className="space-y-1">
                      {certificates.map((file, index) => (
                        <div key={index} className="text-xs text-emerald-600 flex items-center">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></div>
                          {file.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Error and Success Messages */}
          {error && (
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-start space-x-3 shadow-lg">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-lg">Registration Error</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
            </div>
          )}
          
          {success && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-2xl flex items-start space-x-3 shadow-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-lg">Welcome to TalentConnect!</p>
                <p className="text-sm mt-1">{success}</p>
              </div>
            </div>
          )}

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 pt-8">
            <button
              type="submit"
              disabled={loading || Object.keys(validationErrors).length > 0}
              className={`flex-1 py-5 px-8 rounded-2xl text-white font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3 shadow-xl ${
                loading || Object.keys(validationErrors).length > 0
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-700 hover:via-purple-700 hover:to-cyan-700 hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105'
              }`}
              tabIndex={20}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  <span>Creating Your Profile...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Join TalentConnect</span>
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={() => window.location.href = '/login'}
              disabled={loading}
              className="flex-1 sm:flex-initial px-8 py-5 border-2 border-violet-300 text-violet-700 bg-violet-50 rounded-2xl font-bold text-lg hover:bg-violet-100 hover:border-violet-400 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              tabIndex={21}
            >
              <LogIn className="w-5 h-5" />
              <span>Sign In</span>
            </button>
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t-2 border-gray-200">
            <div className="flex justify-center space-x-4 mb-4">
              <button 
                type="button"
                onClick={clearForm}
                className="text-violet-600 hover:text-violet-800 font-semibold text-sm px-4 py-2 rounded-full hover:bg-violet-50 transition-all duration-200"
                tabIndex={22}
              >
                Clear Form
              </button>
              <span className="text-gray-400">•</span>
              <a href="/help" className="text-violet-600 hover:text-violet-800 font-semibold text-sm px-4 py-2 rounded-full hover:bg-violet-50 transition-all duration-200">
                Need Help?
              </a>
            </div>
            <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
              By creating an account, you agree to our Terms of Service and Privacy Policy. 
              Your data is secure and will only be used to match you with relevant opportunities.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobSeekerForm;
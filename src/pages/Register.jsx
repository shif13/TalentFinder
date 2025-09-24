import React, { useState, useEffect } from 'react';
import { User, Building, Sparkles } from 'lucide-react';
import JobSeekerForm from '../components/JobSeekerForm';
import RecruitmentToolkit from '../components/RecruitmentToolkit';

const Register = () => {
  const [userType, setUserType] = useState('jobseeker');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 relative overflow-hidden">
      {/* Subtle animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-blue-200 rounded-full opacity-10 animate-bounce" style={{animationDelay: '2s', animationDuration: '3s'}}></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
    
       {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl mb-6 shadow-xl shadow-violet-500/25">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Join TalentConnect
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Create your professional profile and unlock amazing career opportunities
          </p>
        </div>

        {/* User Type Selection */}
        <div className={`bg-white rounded-2xl shadow-xl p-8 mb-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: '200ms'}}>
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">I am a...</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => setUserType('jobseeker')}
              className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg group ${
                userType === 'jobseeker'
                  ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-lg'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-25'
              }`}
            >
              <User className={`w-8 h-8 mx-auto mb-3 transition-transform duration-300 group-hover:scale-110 ${
                userType === 'jobseeker' ? 'text-blue-600' : 'text-gray-600'
              }`} />
              <h3 className="font-semibold text-lg mb-2">Job Seeker</h3>
              <p className="text-sm text-gray-600">Looking for opportunities and connecting with recruiters</p>
            </button>
            <button
              type="button"
              onClick={() => setUserType('recruiter')}
              className={`p-6 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg group ${
                userType === 'recruiter'
                  ? 'border-purple-500 bg-purple-50 text-purple-700 shadow-lg'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
              }`}
            >
              <Building className={`w-8 h-8 mx-auto mb-3 transition-transform duration-300 group-hover:scale-110 ${
                userType === 'recruiter' ? 'text-purple-600' : 'text-gray-600'
              }`} />
              <h3 className="font-semibold text-lg mb-2">Recruiter</h3>
              <p className="text-sm text-gray-600">Finding and hiring the best talent for your company</p>
            </button>
          </div>
        </div>

        {/* Conditional Rendering: Job Seeker Registration Form OR Recruiter Toolkit */}
        <div className={`transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{transitionDelay: '400ms'}}>
          {userType === 'jobseeker' ? (
            <div className="animate-fadeIn">
              <JobSeekerForm />
            </div>
          ) : (
            <div className="animate-fadeIn">
              <RecruitmentToolkit />
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }

        .bg-blue-25 {
          background-color: #f8fafc;
        }

        .bg-purple-25 {
          background-color: #fdfaff;
        }
      `}</style>
    </div>
  );
};

export default Register;
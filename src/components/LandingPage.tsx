import React from 'react';
import { Play, Users, Trophy, BookOpen, Leaf, Zap, Award, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onLogin: (type: 'student' | 'teacher') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Leaf className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Gamified Environmental
              <br />
              <span className="text-yellow-300">Education Platform</span>
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform environmental learning into an exciting adventure! Play interactive games, 
              earn rewards, and become an eco-ambassador while mastering curriculum subjects.
            </p>
            
            <div className="flex justify-center space-x-6">
              <button
                onClick={() => onLogin('student')}
                className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all shadow-lg flex items-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Start Learning</span>
              </button>
              <button
                onClick={() => onLogin('teacher')}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all flex items-center space-x-2"
              >
                <Users className="w-5 h-5" />
                <span>Teacher Portal</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Unique Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of environmental education with our innovative gamified approach
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Subject-Based Eco Games</h3>
              <p className="text-gray-600 leading-relaxed">
                Play games tied to science, geography, biology, and social studies. Master "Water Cycle Quest" 
                and "Renewable Energy Tycoon" while learning!
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Performance-Based Unlocks</h3>
              <p className="text-gray-600 leading-relaxed">
                Earn coins and XP for correct answers. Unlock higher-level games, AR/VR experiences, 
                and exclusive badges as you progress!
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Real-Life Impact Challenges</h3>
              <p className="text-gray-600 leading-relaxed">
                Take on weekly eco-challenges like "No Plastic Day." Upload proof of your actions 
                and earn bonus points for real-world impact!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
              <div className="text-gray-600">Active Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Teachers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-600 mb-2">50+</div>
              <div className="text-gray-600">Interactive Games</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-600">Engagement Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Environmental Learning?
          </h2>
          <p className="text-xl text-white mb-8">
            Join thousands of students and teachers who are already making learning fun and impactful
          </p>
          <div className="flex justify-center space-x-6">
            <button
              onClick={() => onLogin('student')}
              className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all shadow-lg flex items-center space-x-2"
            >
              <span>Get Started as Student</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
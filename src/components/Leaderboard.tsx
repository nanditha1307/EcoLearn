import React, { useState } from 'react';
import { ArrowLeft, Trophy, Medal, Crown, Star, TrendingUp, Users, Zap } from 'lucide-react';

interface LeaderboardProps {
  onBack: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('school');

  const schoolLeaderboard = [
    { rank: 1, name: 'Sarah Johnson', level: 15, coins: 2450, xp: 4800, badges: 12, streak: 12, avatar: 'SJ' },
    { rank: 2, name: 'Mike Chen', level: 14, coins: 2380, xp: 4650, badges: 11, streak: 10, avatar: 'MC' },
    { rank: 3, name: 'Emma Davis', level: 13, coins: 2290, xp: 4520, badges: 10, streak: 8, avatar: 'ED' },
    { rank: 4, name: 'Alex Rivera', level: 12, coins: 2150, xp: 4200, badges: 9, streak: 7, avatar: 'AR' },
    { rank: 5, name: 'Jordan Kim', level: 12, coins: 2100, xp: 4150, badges: 8, streak: 6, avatar: 'JK' },
    { rank: 6, name: 'Taylor Swift', level: 11, coins: 1950, xp: 3900, badges: 7, streak: 5, avatar: 'TS' },
    { rank: 7, name: 'Morgan Lee', level: 11, coins: 1880, xp: 3800, badges: 7, streak: 4, avatar: 'ML' },
    { rank: 8, name: 'Casey Wilson', level: 10, coins: 1750, xp: 3600, badges: 6, streak: 8, avatar: 'CW' },
  ];

  const collegeLeaderboard = [
    { rank: 1, name: 'Green Valley High School', totalXP: 45600, students: 120, avgLevel: 11.5 },
    { rank: 2, name: 'Riverside Academy', totalXP: 42300, students: 95, avgLevel: 12.2 },
    { rank: 3, name: 'Mountain View School', totalXP: 38900, students: 110, avgLevel: 10.8 },
    { rank: 4, name: 'Oak Creek High', totalXP: 35700, students: 85, avgLevel: 11.1 },
    { rank: 5, name: 'Sunrise Secondary', totalXP: 32400, students: 75, avgLevel: 10.5 },
  ];

  const weeklyChallengers = [
    { rank: 1, name: 'Emma Davis', challenge: 'No Plastic Week', score: 95, badge: '🌿' },
    { rank: 2, name: 'Alex Rivera', challenge: 'Energy Saver Challenge', score: 88, badge: '⚡' },
    { rank: 3, name: 'Sarah Johnson', challenge: 'Water Conservation', score: 85, badge: '💧' },
    { rank: 4, name: 'Mike Chen', challenge: 'Recycling Master', score: 82, badge: '♻️' },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-500" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 text-sm font-bold">{rank}</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-800">EcoLearn Leaderboard</h1>
              <p className="text-gray-600">Compete, Learn, and Lead the Green Revolution!</p>
            </div>
            <div className="w-24"></div>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center">
            <div className="flex bg-gray-100 rounded-full p-1">
              {[
                { id: 'school', label: 'School', icon: Users },
                { id: 'college', label: 'Inter-School', icon: TrendingUp },
                { id: 'weekly', label: 'Weekly Challenges', icon: Star }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-white text-green-600 shadow-md'
                        : 'text-gray-600 hover:text-green-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Main Leaderboard */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6">
              <div className="flex items-center space-x-3">
                <Trophy className="w-8 h-8" />
                <h2 className="text-2xl font-bold">
                  {activeTab === 'school' ? 'School Rankings' : 
                   activeTab === 'college' ? 'Inter-School Competition' : 'Weekly Challenge Champions'}
                </h2>
              </div>
            </div>
            
            <div className="p-6">
              {activeTab === 'school' && (
                <div className="space-y-4">
                  {schoolLeaderboard.map((student) => (
                    <div key={student.rank} className={`flex items-center space-x-4 p-4 rounded-lg transition-all hover:shadow-md ${
                      student.rank <= 3 ? 'bg-gradient-to-r from-yellow-50 to-green-50 border-2 border-yellow-200' : 'bg-gray-50'
                    }`}>
                      <div className="flex items-center space-x-3">
                        {getRankIcon(student.rank)}
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                          student.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                          student.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                          student.rank === 3 ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                          'bg-gradient-to-r from-green-400 to-blue-400'
                        }`}>
                          {student.avatar}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-lg">{student.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Level {student.level}</span>
                          <span>•</span>
                          <span>{student.badges} badges</span>
                          <span>•</span>
                          <span>{student.streak} day streak</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1 text-yellow-500">
                              <Trophy className="w-4 h-4" />
                              <span className="font-bold">{student.coins}</span>
                            </div>
                            <div className="text-gray-500 text-xs">Coins</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1 text-blue-500">
                              <Zap className="w-4 h-4" />
                              <span className="font-bold">{student.xp}</span>
                            </div>
                            <div className="text-gray-500 text-xs">XP</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'college' && (
                <div className="space-y-4">
                  {collegeLeaderboard.map((school) => (
                    <div key={school.rank} className={`flex items-center justify-between p-4 rounded-lg transition-all hover:shadow-md ${
                      school.rank <= 3 ? 'bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200' : 'bg-gray-50'
                    }`}>
                      <div className="flex items-center space-x-4">
                        {getRankIcon(school.rank)}
                        <div>
                          <h3 className="font-semibold text-gray-800 text-lg">{school.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{school.students} students</span>
                            <span>•</span>
                            <span>Avg Level {school.avgLevel}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{school.totalXP.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">Total XP</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'weekly' && (
                <div className="space-y-4">
                  {weeklyChallengers.map((challenger) => (
                    <div key={challenger.rank} className={`flex items-center justify-between p-4 rounded-lg transition-all hover:shadow-md ${
                      challenger.rank <= 3 ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200' : 'bg-gray-50'
                    }`}>
                      <div className="flex items-center space-x-4">
                        {getRankIcon(challenger.rank)}
                        <div className="text-2xl">{challenger.badge}</div>
                        <div>
                          <h3 className="font-semibold text-gray-800">{challenger.name}</h3>
                          <p className="text-sm text-gray-600">{challenger.challenge}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-purple-600">{challenger.score}%</div>
                        <div className="text-sm text-gray-500">Completion</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* User's Current Rank */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Your Current Rank</h3>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border-2 border-green-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Alex Rivera</div>
                  <div className="text-sm text-gray-600">Level 12</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-bold text-yellow-600">2150</div>
                  <div className="text-gray-500 text-xs">Coins</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-blue-600">4200</div>
                  <div className="text-gray-500 text-xs">XP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Achievements */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">This Week's Achievements</h3>
            <div className="space-y-3">
              {[
                { icon: '🌿', title: 'Eco Champion', desc: 'Completed 3 challenges' },
                { icon: '⚡', title: 'Energy Saver', desc: 'Reduced consumption 15%' },
                { icon: '💧', title: 'Water Wise', desc: 'Mastered water cycle' }
              ].map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{achievement.title}</div>
                    <div className="text-gray-600 text-xs">{achievement.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard Stats */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Competition Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Players</span>
                <span className="font-bold text-green-600">1,247</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Schools</span>
                <span className="font-bold text-blue-600">15</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Challenges Completed</span>
                <span className="font-bold text-purple-600">3,452</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">CO2 Saved</span>
                <span className="font-bold text-green-600">2.3 tons</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
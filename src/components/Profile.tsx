import React, { useState } from 'react';
import { ArrowLeft, User, Trophy, Star, Target, Calendar, BookOpen, Zap, Coins, Award, CreditCard as Edit2, Camera, Download } from 'lucide-react';

interface ProfileProps {
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const userProfile = {
    name: 'Alex Rivera',
    email: 'alex.rivera@student.edu',
    school: 'Green Valley High School',
    class: 'Grade 10',
    joinDate: 'September 2024',
    bio: 'Passionate about environmental conservation and renewable energy. Love playing eco-games!',
    level: 12,
    xp: 4200,
    coins: 2150,
    totalGamesPlayed: 45,
    streakDays: 7,
    averageScore: 85
  };

  const badges = [
    { name: 'Water Saver', description: 'Completed Water Cycle Quest', icon: '💧', earned: '2 days ago', rarity: 'Common' },
    { name: 'Energy Hero', description: 'Mastered Renewable Energy Tycoon', icon: '⚡', earned: '1 week ago', rarity: 'Rare' },
    { name: 'Science Explorer', description: 'Played 10 science games', icon: '🔬', earned: '2 weeks ago', rarity: 'Common' },
    { name: 'Green Innovator', description: 'Completed 5 eco-challenges', icon: '🌿', earned: '3 weeks ago', rarity: 'Epic' },
    { name: 'Streak Master', description: 'Maintained 7-day learning streak', icon: '🔥', earned: '1 month ago', rarity: 'Rare' },
    { name: 'Quiz Champion', description: 'Scored 100% in pollution quiz', icon: '🏆', earned: '1 month ago', rarity: 'Legendary' }
  ];

  const gameHistory = [
    { game: 'Water Cycle Quest', score: 95, date: '2 days ago', xpEarned: 200, coinsEarned: 75 },
    { game: 'Pollution Cleanup Puzzle', score: 88, date: '5 days ago', xpEarned: 180, coinsEarned: 65 },
    { game: 'Renewable Energy Tycoon', score: 92, date: '1 week ago', xpEarned: 220, coinsEarned: 80 },
    { game: 'Biodiversity Explorer', score: 78, date: '2 weeks ago', xpEarned: 150, coinsEarned: 55 },
    { game: 'Climate Change Challenge', score: 85, date: '3 weeks ago', xpEarned: 170, coinsEarned: 60 }
  ];

  const achievements = [
    { title: 'First Win', description: 'Won your first eco-game', progress: 100 },
    { title: 'Eco Warrior', description: 'Complete 50 games', progress: 90 },
    { title: 'Knowledge Seeker', description: 'Play games from all subjects', progress: 75 },
    { title: 'Challenge Master', description: 'Complete 10 real-life challenges', progress: 40 },
    { title: 'Top Performer', description: 'Reach top 3 in school leaderboard', progress: 60 }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'border-gray-300 bg-gray-50';
      case 'Rare': return 'border-blue-300 bg-blue-50';
      case 'Epic': return 'border-purple-300 bg-purple-50';
      case 'Legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-8">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <User className="w-12 h-12 text-white" />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white text-green-500 rounded-full flex items-center justify-center hover:bg-green-50 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-2">
                  <h1 className="text-3xl font-bold">{userProfile.name}</h1>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-white/90 mb-2">{userProfile.bio}</p>
                <div className="flex items-center space-x-6 text-white/80 text-sm">
                  <span>{userProfile.school}</span>
                  <span>•</span>
                  <span>{userProfile.class}</span>
                  <span>•</span>
                  <span>Joined {userProfile.joinDate}</span>
                </div>
              </div>
              
              <button className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all backdrop-blur-sm flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Certificate</span>
              </button>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="bg-white p-6 border-b">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">Level {userProfile.level}</div>
                <div className="text-sm text-gray-500">Current Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{userProfile.xp.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{userProfile.coins.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Coins</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{userProfile.totalGamesPlayed}</div>
                <div className="text-sm text-gray-500">Games Played</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{userProfile.streakDays}</div>
                <div className="text-sm text-gray-500">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{userProfile.averageScore}%</div>
                <div className="text-sm text-gray-500">Avg Score</div>
              </div>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="bg-white">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'badges', label: 'Badges', icon: Award },
                { id: 'history', label: 'Game History', icon: BookOpen },
                { id: 'achievements', label: 'Achievements', icon: Target }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'border-green-500 text-green-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Progress Chart */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Learning Progress</h2>
                <div className="space-y-4">
                  {[
                    { subject: 'Environmental Science', progress: 85, color: 'green' },
                    { subject: 'Geography', progress: 78, color: 'blue' },
                    { subject: 'Biology', progress: 92, color: 'purple' },
                    { subject: 'Physics', progress: 70, color: 'yellow' }
                  ].map((subject) => (
                    <div key={subject.subject}>
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-gray-700">{subject.subject}</span>
                        <span className={`text-${subject.color}-600 font-bold`}>{subject.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r from-${subject.color}-400 to-${subject.color}-500 h-2 rounded-full`}
                          style={{ width: `${subject.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {gameHistory.slice(0, 3).map((game, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-800">{game.game}</h3>
                        <p className="text-gray-600 text-sm">{game.date}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{game.score}%</div>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <Zap className="w-3 h-3" />
                            <span>+{game.xpEarned}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Coins className="w-3 h-3" />
                            <span>+{game.coinsEarned}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Badge Collection</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {badges.map((badge, index) => (
                  <div key={index} className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${getRarityColor(badge.rarity)}`}>
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="text-3xl">{badge.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{badge.name}</h3>
                        <p className="text-gray-600 text-sm">{badge.description}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        badge.rarity === 'Common' ? 'bg-gray-100 text-gray-700' :
                        badge.rarity === 'Rare' ? 'bg-blue-100 text-blue-700' :
                        badge.rarity === 'Epic' ? 'bg-purple-100 text-purple-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {badge.rarity}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">Earned {badge.earned}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Game History</h2>
              <div className="space-y-4">
                {gameHistory.map((game, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div>
                      <h3 className="font-semibold text-gray-800">{game.game}</h3>
                      <p className="text-gray-600 text-sm">{game.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">{game.score}%</div>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-blue-500" />
                          <span>+{game.xpEarned}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Coins className="w-3 h-3 text-yellow-500" />
                          <span>+{game.coinsEarned}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Achievement Progress</h2>
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-800">{achievement.title}</h3>
                        <p className="text-gray-600 text-sm">{achievement.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{achievement.progress}%</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full transition-all"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Level Progress */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Level Progress</h3>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-green-600 mb-2">Level {userProfile.level}</div>
              <div className="text-sm text-gray-600">2,800 XP to Level 13</div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div className="bg-gradient-to-r from-green-400 to-blue-400 h-3 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <div className="text-xs text-gray-500 text-center">4,200 / 7,000 XP</div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rank in School</span>
                <span className="font-bold text-green-600">#4</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Favorite Subject</span>
                <span className="font-bold text-blue-600">Biology</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Best Score</span>
                <span className="font-bold text-purple-600">95%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Play Time</span>
                <span className="font-bold text-orange-600">42h</span>
              </div>
            </div>
          </div>

          {/* Next Unlocks */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Next Unlocks</h3>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="font-semibold text-gray-800 text-sm">AR Ocean Explorer</div>
                <div className="text-xs text-gray-600">Unlock at Level 15</div>
                <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                  <div className="bg-green-400 h-1 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="font-semibold text-gray-800 text-sm">Climate Change VR</div>
                <div className="text-xs text-gray-600">Collect 3000 coins</div>
                <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                  <div className="bg-yellow-400 h-1 rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
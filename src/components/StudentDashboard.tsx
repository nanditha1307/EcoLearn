import React, { useState } from 'react';
import { Play, Coins, Zap, Trophy, Lock, Star, Target, MessageCircle, Gift } from 'lucide-react';
import { AIMentor } from './AIMentor';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate }) => {
  const [showAIMentor, setShowAIMentor] = useState(false);
  
  const studentStats = {
    coins: 1250,
    xp: 3420,
    level: 12,
    badges: 8,
    streak: 7
  };

  const games = [
    {
      id: 1,
      title: 'Water Cycle Quest',
      subject: 'Science',
      difficulty: 'Easy',
      coins: 50,
      xp: 100,
      locked: false,
      completed: true,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Pollution Cleanup Puzzle',
      subject: 'Geography',
      difficulty: 'Medium',
      coins: 75,
      xp: 150,
      locked: false,
      completed: false,
      rating: 4.9
    },
    {
      id: 3,
      title: 'Renewable Energy Tycoon',
      subject: 'Physics',
      difficulty: 'Hard',
      coins: 100,
      xp: 200,
      locked: false,
      completed: false,
      rating: 4.7
    },
    {
      id: 4,
      title: 'Biodiversity Explorer',
      subject: 'Biology',
      difficulty: 'Medium',
      coins: 80,
      xp: 160,
      locked: true,
      completed: false,
      rating: 4.9
    }
  ];

  const challenges = [
    {
      id: 1,
      title: 'No Plastic Day',
      description: 'Avoid single-use plastics for a whole day',
      reward: 200,
      deadline: '2 days left',
      difficulty: 'Medium'
    },
    {
      id: 2,
      title: 'Energy Saver Challenge',
      description: 'Reduce energy consumption by 20%',
      reward: 150,
      deadline: '5 days left',
      difficulty: 'Easy'
    }
  ];

  const recentAchievements = [
    { title: 'Water Saver', description: 'Completed Water Cycle Quest', date: '2 days ago' },
    { title: 'Science Explorer', description: 'Played 10 science games', date: '5 days ago' },
    { title: 'Streak Master', description: 'Maintained 7-day learning streak', date: '1 week ago' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Stats */}
      <div className="mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome back, Alex!</h1>
              <p className="text-gray-600">Ready for your next eco-adventure?</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAIMentor(true)}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105 flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>AI Mentor</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-4 rounded-lg text-center">
              <Coins className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{studentStats.coins}</div>
              <div className="text-sm opacity-90">Coins</div>
            </div>
            <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white p-4 rounded-lg text-center">
              <Zap className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{studentStats.xp}</div>
              <div className="text-sm opacity-90">XP</div>
            </div>
            <div className="bg-gradient-to-r from-green-400 to-green-500 text-white p-4 rounded-lg text-center">
              <Star className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">Level {studentStats.level}</div>
              <div className="text-sm opacity-90">Current Level</div>
            </div>
            <div className="bg-gradient-to-r from-purple-400 to-purple-500 text-white p-4 rounded-lg text-center">
              <Trophy className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{studentStats.badges}</div>
              <div className="text-sm opacity-90">Badges</div>
            </div>
            <div className="bg-gradient-to-r from-red-400 to-red-500 text-white p-4 rounded-lg text-center">
              <Target className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{studentStats.streak}</div>
              <div className="text-sm opacity-90">Day Streak</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Games Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Subject-Based Eco Games</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {games.map((game) => (
                <div key={game.id} className={`border-2 rounded-lg p-4 transition-all hover:shadow-md ${
                  game.locked ? 'border-gray-200 bg-gray-50' : 'border-green-200 bg-green-50 hover:border-green-300'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <h3 className={`font-semibold ${game.locked ? 'text-gray-500' : 'text-gray-800'}`}>
                        {game.title}
                      </h3>
                      {game.locked && <Lock className="w-4 h-4 text-gray-400" />}
                      {game.completed && <Trophy className="w-4 h-4 text-yellow-500" />}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{game.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>{game.subject}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      game.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                      game.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-sm">
                      <div className="flex items-center space-x-1">
                        <Coins className="w-4 h-4 text-yellow-500" />
                        <span>{game.coins}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Zap className="w-4 h-4 text-blue-500" />
                        <span>{game.xp}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => !game.locked && onNavigate('game')}
                      disabled={game.locked}
                      className={`px-4 py-2 rounded-full font-medium transition-all ${
                        game.locked
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-green-500 text-white hover:bg-green-600 hover:scale-105'
                      }`}
                    >
                      <Play className="w-4 h-4 inline mr-1" />
                      {game.completed ? 'Replay' : 'Play'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Eco Challenges */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Real-Life Eco Challenges</h2>
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <div key={challenge.id} className="border-2 border-orange-200 bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{challenge.title}</h3>
                    <div className="flex items-center space-x-1 text-yellow-500">
                      <Gift className="w-4 h-4" />
                      <span className="font-semibold">{challenge.reward}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{challenge.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-sm">
                      <span className="text-red-600 font-medium">{challenge.deadline}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-orange-600 transition-all">
                      Accept Challenge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Achievements */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              {recentAchievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 text-sm">{achievement.title}</h4>
                    <p className="text-gray-600 text-xs">{achievement.description}</p>
                    <span className="text-gray-500 text-xs">{achievement.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('leaderboard')}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white p-3 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all flex items-center justify-center space-x-2"
              >
                <Trophy className="w-4 h-4" />
                <span>View Leaderboard</span>
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center space-x-2"
              >
                <Star className="w-4 h-4" />
                <span>View Profile</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Mentor Modal */}
      {showAIMentor && (
        <AIMentor onClose={() => setShowAIMentor(false)} />
      )}
    </div>
  );
};
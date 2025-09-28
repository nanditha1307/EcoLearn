import React, { useState } from 'react';
import { Users, BookOpen, TrendingUp, Award, Plus, Eye, MessageSquare, Download } from 'lucide-react';

interface TeacherDashboardProps {
  onNavigate: (page: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const classStats = {
    totalStudents: 45,
    activeToday: 32,
    avgEngagement: 87,
    completedGames: 234,
    avgScore: 82
  };

  const topPerformers = [
    { name: 'Sarah Johnson', level: 15, coins: 2450, streak: 12 },
    { name: 'Mike Chen', level: 14, coins: 2380, streak: 10 },
    { name: 'Emma Davis', level: 13, coins: 2290, streak: 8 },
    { name: 'Alex Rivera', level: 12, coins: 2150, streak: 7 }
  ];

  const recentActivity = [
    { student: 'Sarah Johnson', activity: 'Completed Water Cycle Quest', time: '2 minutes ago', score: 95 },
    { student: 'Mike Chen', activity: 'Started Pollution Cleanup Puzzle', time: '5 minutes ago', score: null },
    { student: 'Emma Davis', activity: 'Earned "Energy Hero" badge', time: '12 minutes ago', score: null },
    { student: 'Alex Rivera', activity: 'Completed No Plastic Day challenge', time: '1 hour ago', score: null }
  ];

  const assignments = [
    {
      id: 1,
      title: 'Water Conservation Module',
      game: 'Water Cycle Quest',
      assigned: 45,
      completed: 38,
      avgScore: 85,
      dueDate: '2025-01-20'
    },
    {
      id: 2,
      title: 'Renewable Energy Basics',
      game: 'Renewable Energy Tycoon',
      assigned: 45,
      completed: 22,
      avgScore: 78,
      dueDate: '2025-01-25'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Teacher Dashboard</h1>
              <p className="text-gray-600">Monitor your students' eco-learning progress</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-full hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>New Assignment</span>
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-200 transition-all flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
          
          {/* Class Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white p-4 rounded-lg text-center">
              <Users className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{classStats.totalStudents}</div>
              <div className="text-sm opacity-90">Total Students</div>
            </div>
            <div className="bg-gradient-to-r from-green-400 to-green-500 text-white p-4 rounded-lg text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{classStats.activeToday}</div>
              <div className="text-sm opacity-90">Active Today</div>
            </div>
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-4 rounded-lg text-center">
              <BookOpen className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{classStats.avgEngagement}%</div>
              <div className="text-sm opacity-90">Avg Engagement</div>
            </div>
            <div className="bg-gradient-to-r from-purple-400 to-purple-500 text-white p-4 rounded-lg text-center">
              <Award className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{classStats.completedGames}</div>
              <div className="text-sm opacity-90">Games Completed</div>
            </div>
            <div className="bg-gradient-to-r from-red-400 to-red-500 text-white p-4 rounded-lg text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <div className="text-2xl font-bold">{classStats.avgScore}%</div>
              <div className="text-sm opacity-90">Avg Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'students', label: 'Students' },
              { id: 'assignments', label: 'Assignments' },
              { id: 'analytics', label: 'Analytics' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-800">{activity.student}</h3>
                        <p className="text-gray-600 text-sm">{activity.activity}</p>
                        <span className="text-gray-500 text-xs">{activity.time}</span>
                      </div>
                      {activity.score && (
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{activity.score}%</div>
                          <div className="text-xs text-gray-500">Score</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Assignments */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Current Assignments</h2>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                        <button className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-600 transition-all flex items-center space-x-1">
                          <Eye className="w-3 h-3" />
                          <span>View Details</span>
                        </button>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">Game: {assignment.game}</p>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-gray-500">Assigned</div>
                          <div className="font-semibold">{assignment.assigned}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Completed</div>
                          <div className="font-semibold text-green-600">{assignment.completed}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Avg Score</div>
                          <div className="font-semibold text-blue-600">{assignment.avgScore}%</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Due Date</div>
                          <div className="font-semibold">{assignment.dueDate}</div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{Math.round((assignment.completed / assignment.assigned) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full" 
                            style={{ width: `${(assignment.completed / assignment.assigned) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'students' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Progress</h2>
              <div className="space-y-4">
                {topPerformers.map((student, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{student.name}</h3>
                        <p className="text-gray-600 text-sm">Level {student.level} • {student.streak} day streak</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-600">{student.coins}</div>
                      <div className="text-xs text-gray-500">Coins</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Performers */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Top Performers</h3>
            <div className="space-y-3">
              {topPerformers.slice(0, 3).map((student, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                    index === 1 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                    'bg-gradient-to-r from-orange-400 to-orange-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 text-sm">{student.name}</h4>
                    <p className="text-gray-600 text-xs">Level {student.level} • {student.coins} coins</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="w-full mt-4 bg-gradient-to-r from-green-500 to-blue-500 text-white p-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all text-sm"
            >
              View Full Leaderboard
            </button>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Create Assignment</span>
              </button>
              <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white p-3 rounded-lg hover:from-green-600 hover:to-teal-600 transition-all flex items-center justify-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { LandingPage } from './components/LandingPage';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { GameInterface } from './components/GameInterface';
import { Leaderboard } from './components/Leaderboard';
import { Profile } from './components/Profile';
import { UserProvider } from './context/UserContext';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userType, setUserType] = useState<'student' | 'teacher' | null>(null);

  const handleLogin = (type: 'student' | 'teacher') => {
    setUserType(type);
    setCurrentPage(type === 'student' ? 'student-dashboard' : 'teacher-dashboard');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onLogin={handleLogin} />;
      case 'student-dashboard':
        return <StudentDashboard onNavigate={setCurrentPage} />;
      case 'teacher-dashboard':
        return <TeacherDashboard onNavigate={setCurrentPage} />;
      case 'game':
        return <GameInterface onBack={() => setCurrentPage('student-dashboard')} />;
      case 'leaderboard':
        return <Leaderboard onBack={() => setCurrentPage(userType === 'student' ? 'student-dashboard' : 'teacher-dashboard')} />;
      case 'profile':
        return <Profile onBack={() => setCurrentPage(userType === 'student' ? 'student-dashboard' : 'teacher-dashboard')} />;
      default:
        return <LandingPage onLogin={handleLogin} />;
    }
  };

  return (
    <UserProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        {currentPage !== 'landing' && (
          <Navigation 
            currentPage={currentPage} 
            onNavigate={setCurrentPage}
            userType={userType}
          />
        )}
        {renderPage()}
      </div>
    </UserProvider>
  );
}

export default App;
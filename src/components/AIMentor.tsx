import React, { useState, useEffect } from 'react';
import { X, Send, Bot, User, Lightbulb, Target, BookOpen, TrendingUp } from 'lucide-react';

interface AIMentorProps {
  onClose: () => void;
}

export const AIMentor: React.FC<AIMentorProps> = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi Alex! I'm your AI Eco-Mentor. I've been analyzing your progress and I'm here to help you become an even better eco-champion! 🌱",
      timestamp: new Date()
    },
    {
      id: 2,
      sender: 'bot',
      text: "I noticed you scored 95% on the Water Cycle Quest - amazing work! Would you like some tips to tackle the Renewable Energy Tycoon game next?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickSuggestions = [
    { text: "Help me with biology games", icon: "🧬" },
    { text: "What should I focus on?", icon: "🎯" },
    { text: "Show my weak areas", icon: "📊" },
    { text: "Eco-challenge tips", icon: "🌍" }
  ];

  const mentorInsights = [
    {
      title: "Strong in Water Cycle",
      description: "You excel at science-based environmental topics",
      icon: "💧",
      color: "blue"
    },
    {
      title: "Improve Geography",
      description: "Focus more on location-based environmental games",
      icon: "🌍",
      color: "green"
    },
    {
      title: "Consistent Learner",
      description: "Great 7-day learning streak! Keep it up!",
      icon: "🔥",
      color: "red"
    }
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'user' as const,
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Great question! Based on your performance, I recommend focusing on renewable energy concepts. You're doing well with water conservation - let's build on that foundation! 🌱",
        "I can see you're curious about biology! Try the Biodiversity Explorer game next. It combines your strong science skills with new ecological concepts. 🦋",
        "Looking at your progress, you've mastered 85% of environmental science topics. Your weak area seems to be climate change effects - shall we work on that? 🌡️",
        "Perfect timing! The current eco-challenge 'No Plastic Day' aligns with your interests. I'll give you some practical tips to score high! ♻️"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'bot',
        text: randomResponse,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 2000);
  };

  const handleQuickSuggestion = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">AI Eco-Mentor</h2>
                <p className="text-purple-100">Your personalized learning assistant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* AI Insights */}
          <div className="grid md:grid-cols-3 gap-4">
            {mentorInsights.map((insight, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-lg">{insight.icon}</span>
                  <h4 className="font-semibold text-sm">{insight.title}</h4>
                </div>
                <p className="text-xs text-white/80">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex h-96">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.sender === 'bot' && (
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 px-4 py-2 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Quick Suggestions */}
            <div className="px-6 py-3 border-t bg-gray-50">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSuggestion(suggestion.text)}
                    className="flex items-center space-x-2 bg-white px-3 py-2 rounded-full text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border"
                  >
                    <span>{suggestion.icon}</span>
                    <span>{suggestion.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                  placeholder="Ask your AI mentor anything about eco-learning..."
                  className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleSendMessage(inputMessage)}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-2 rounded-full hover:from-purple-600 hover:to-blue-600 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 bg-gray-50 border-l p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Learning Recommendations</h3>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  <h4 className="font-semibold text-gray-800">Next Best Game</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">Based on your progress, try "Renewable Energy Tycoon" - it builds on your water cycle knowledge!</p>
                <button className="w-full bg-green-500 text-white py-2 rounded-lg text-sm hover:bg-green-600 transition-colors">
                  Start Game
                </button>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <Target className="w-5 h-5 text-red-500" />
                  <h4 className="font-semibold text-gray-800">Focus Areas</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Geography</span>
                    <span className="text-red-600">70%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Climate Change</span>
                    <span className="text-yellow-600">75%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Renewable Energy</span>
                    <span className="text-green-600">85%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  <h4 className="font-semibold text-gray-800">Weekly Goal</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">Complete 3 more games to unlock AR Ocean Explorer!</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">2/3 games completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
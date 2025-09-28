import React, { useState, useEffect } from 'react';
import { ArrowLeft, Coins, Zap, Clock, HelpCircle, Check, X, Star } from 'lucide-react';

interface GameInterfaceProps {
  onBack: () => void;
}

export const GameInterface: React.FC<GameInterfaceProps> = ({ onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);

  const gameData = {
    title: 'Water Cycle Quest',
    subject: 'Science',
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        question: 'What is the process called when water changes from liquid to vapor?',
        options: ['Condensation', 'Evaporation', 'Precipitation', 'Collection'],
        correct: 1,
        explanation: 'Evaporation is when water changes from liquid to vapor due to heat from the sun.'
      },
      {
        id: 2,
        question: 'Which of these is NOT a step in the water cycle?',
        options: ['Evaporation', 'Photosynthesis', 'Condensation', 'Precipitation'],
        correct: 1,
        explanation: 'Photosynthesis is a process in plants, not part of the water cycle.'
      },
      {
        id: 3,
        question: 'What happens during condensation in the water cycle?',
        options: ['Water falls as rain', 'Water vapor turns to liquid', 'Water collects in oceans', 'Water heats up'],
        correct: 1,
        explanation: 'Condensation occurs when water vapor in the air cools and turns back into liquid water droplets.'
      },
      {
        id: 4,
        question: 'Where does most evaporation occur?',
        options: ['Rivers', 'Oceans', 'Lakes', 'Clouds'],
        correct: 1,
        explanation: 'Oceans cover most of Earth\'s surface and provide the majority of water that evaporates.'
      },
      {
        id: 5,
        question: 'What role do clouds play in the water cycle?',
        options: ['Store water vapor', 'Heat water', 'Filter water', 'Create wind'],
        correct: 0,
        explanation: 'Clouds store water vapor and release it as precipitation when conditions are right.'
      }
    ]
  };

  useEffect(() => {
    if (!gameCompleted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameCompleted) {
      handleGameComplete();
    }
  }, [timeLeft, gameCompleted]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowResult(true);
    
    if (selectedAnswer === gameData.questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion < gameData.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(60);
      } else {
        handleGameComplete();
      }
    }, 3000);
  };

  const handleGameComplete = () => {
    setGameCompleted(true);
    const accuracy = (score / gameData.questions.length) * 100;
    const coins = Math.floor(accuracy * 0.5) + 20; // Base 20 coins + accuracy bonus
    const xp = Math.floor(accuracy * 2) + 50; // Base 50 XP + accuracy bonus
    setEarnedCoins(coins);
    setEarnedXP(xp);
  };

  if (gameCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Quest Complete!</h1>
              <p className="text-gray-600">Great job on completing the Water Cycle Quest</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{score}/{gameData.questions.length}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">+{earnedCoins}</div>
                <div className="text-sm text-gray-600">Coins Earned</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">+{earnedXP}</div>
                <div className="text-sm text-gray-600">XP Gained</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Achievement Unlocked!</h3>
              <p className="text-gray-600 text-sm">🏆 Water Cycle Explorer - Completed your first water cycle quest</p>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={onBack}
                className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-full font-semibold hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
              >
                Back to Dashboard
              </button>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 border-2 border-green-500 text-green-600 py-3 px-6 rounded-full font-semibold hover:bg-green-50 transition-all"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = gameData.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-red-500" />
                <span className={`font-bold ${timeLeft < 20 ? 'text-red-500' : 'text-gray-700'}`}>
                  {timeLeft}s
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Coins className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-gray-700">Coins: +{Math.floor(((score / (currentQuestion + 1)) * 100) * 0.5) + 20}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{gameData.title}</h1>
              <p className="text-gray-600">{gameData.subject} • Question {currentQuestion + 1} of {gameData.totalQuestions}</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">Score: {score}/{currentQuestion + (showResult ? 1 : 0)}</div>
              <div className="w-48 bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentQuestion + 1) / gameData.totalQuestions) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
              {currentQ.question}
            </h2>
            
            <div className="grid gap-4">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`p-4 rounded-lg border-2 text-left transition-all transform hover:scale-105 ${
                    selectedAnswer === index
                      ? showResult
                        ? index === currentQ.correct
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-red-500 bg-red-50 text-red-700'
                        : 'border-blue-500 bg-blue-50 text-blue-700'
                      : showResult && index === currentQ.correct
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                  } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{option}</span>
                    {showResult && (
                      <div>
                        {index === currentQ.correct ? (
                          <Check className="w-5 h-5 text-green-600" />
                        ) : selectedAnswer === index ? (
                          <X className="w-5 h-5 text-red-600" />
                        ) : null}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {showResult && (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <div className="flex items-start space-x-3">
                <HelpCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-1">Explanation</h4>
                  <p className="text-blue-700 text-sm">{currentQ.explanation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Progress: {currentQuestion + 1} / {gameData.totalQuestions}
            </div>
            
            {!showResult ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className={`px-8 py-3 rounded-full font-semibold transition-all transform ${
                  selectedAnswer !== null
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600 hover:scale-105'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <div className="text-sm text-gray-500">
                {currentQuestion < gameData.questions.length - 1 
                  ? 'Next question in a moment...' 
                  : 'Calculating final results...'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
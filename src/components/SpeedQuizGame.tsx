import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Subject, GameQuestion } from '../types';
import { GoogleGenAI, Type } from '@google/genai';

interface SpeedQuizGameProps {
  subject: Subject;
  onGoBack: () => void;
  onAddStars: (stars: number) => void;
}

const GAME_DURATION = 60; // 60 seconds

type GameState = 'loading' | 'playing' | 'finished';

const SpeedQuizGame: React.FC<SpeedQuizGameProps> = ({ subject, onGoBack, onAddStars }) => {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [generatedQuestions, setGeneratedQuestions] = useState<GameQuestion[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const questions = useMemo(() => {
    const questionSet = generatedQuestions.length > 0 ? generatedQuestions : subject.game.questions;
    return [...questionSet].sort(() => Math.random() - 0.5);
  }, [generatedQuestions, subject.game.questions]);

  const currentQuestion = questions[currentQuestionIndex];
  
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  useEffect(() => {
    if (currentQuestion) {
      setShuffledOptions([...currentQuestion.options].sort(() => Math.random() - 0.5));
    }
  }, [currentQuestion]);
  
  useEffect(() => {
    const generateNewQuestions = async () => {
      setGameState('loading');
      try {
        if (!process.env.API_KEY) {
          throw new Error("API key is not set.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `Tạo 10 câu hỏi trắc nghiệm cho trò chơi tốc độ dành cho học sinh lớp 5 về môn ${subject.name}. Câu hỏi cần ngắn gọn, vui nhộn và phù hợp để trả lời nhanh. Mỗi câu hỏi có 4 lựa chọn.`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctAnswer'],
              },
            },
          },
        });
        const parsedQuestions = JSON.parse(response.text);
        if (Array.isArray(parsedQuestions) && parsedQuestions.length > 0) {
          setGeneratedQuestions(parsedQuestions);
        } else {
          throw new Error("Invalid game question format received.");
        }
      } catch (e) {
        console.error("Failed to generate game questions, using fallback:", e);
        setGeneratedQuestions(subject.game.questions);
      } finally {
        setGameState('playing');
        setTimeLeft(GAME_DURATION);
        setScore(0);
        setCurrentQuestionIndex(0);
      }
    };
    generateNewQuestions();
  }, [subject]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('finished');
      onAddStars(score * 5);
    }
  }, [gameState, timeLeft, onAddStars, score]);

  const handleAnswer = useCallback((answer: string) => {
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentQuestionIndex(0);
    }
  }, [currentQuestion, currentQuestionIndex, questions.length]);

  const handlePlayAgain = useCallback(() => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setCurrentQuestionIndex(0);
    const questionSet = generatedQuestions.length > 0 ? generatedQuestions : subject.game.questions;
    setGeneratedQuestions([...questionSet].sort(() => Math.random() - 0.5));
    setGameState('playing');
  }, [generatedQuestions, subject.game.questions]);
  
   if (gameState === 'loading') {
    return (
       <div className="bg-white p-6 rounded-2xl shadow-lg animate-fade-in text-center flex flex-col items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500"></div>
        <p className="mt-6 text-2xl font-semibold text-gray-700">Đang chuẩn bị thử thách mới!</p>
        <p className="text-gray-500">Vui lòng chờ trong giây lát...</p>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg animate-fade-in text-center">
        <h1 className="text-3xl font-extrabold mb-2">Hết giờ!</h1>
        <div className="text-5xl mb-4">⏰</div>
        <p className="text-xl mb-4">Bạn đã trả lời đúng <span className="font-bold text-green-600">{score}</span> câu hỏi.</p>
        <p className="text-xl mb-6">Bạn nhận được <span className="font-bold text-yellow-500">{score * 5} ⭐</span></p>
        <div className="flex justify-center space-x-4">
          <button onClick={handlePlayAgain} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition-colors">
            Chơi lại
          </button>
          <button onClick={onGoBack} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full transition-colors">
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg animate-fade-in">
      <header className="flex justify-between items-center mb-4">
        <div className={`text-3xl font-bold ${subject.color} p-2 rounded-lg text-white`}>{subject.icon} {subject.name}</div>
        <div className="flex space-x-4 text-xl font-bold">
          <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full">⭐ {score}</div>
          <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full">⏰ {timeLeft}s</div>
        </div>
      </header>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
        <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${(timeLeft / GAME_DURATION) * 100}%`, transition: 'width 1s linear' }}></div>
      </div>
      
      {currentQuestion ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">{currentQuestion.question}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {shuffledOptions.map(option => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold p-4 rounded-lg shadow hover:opacity-90 transform hover:scale-105 transition-transform duration-200"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
         <p>Đang tải câu hỏi...</p>
      )}

       <button onClick={onGoBack} className="mt-8 text-gray-500 hover:text-gray-700">
            Thoát trò chơi
        </button>
    </div>
  );
};

export default SpeedQuizGame;

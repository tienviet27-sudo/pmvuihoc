import React, { useState, useEffect, useCallback } from 'react';
import { Subject, Question, Lesson } from './types.ts';
import Quiz from './Quiz.tsx';
import { GoogleGenAI, Type } from '@google/genai';

interface SubjectScreenProps {
  subject: Subject;
  onGoHome: () => void;
  onAddStars: (stars: number) => void;
}

const SubjectScreen: React.FC<SubjectScreenProps> = ({ subject, onGoHome, onAddStars }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuestions = useCallback(async (lesson: Lesson) => {
    setIsLoading(true);
    setError(null);
    try {
      if (!process.env.API_KEY) {
        throw new Error("API key is not set.");
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Tạo 3 câu hỏi trắc nghiệm cho học sinh lớp 5 về môn ${subject.name}, chủ đề "${lesson.title}". Mỗi câu hỏi có 4 lựa chọn, trong đó chỉ có một đáp án đúng.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING, description: "Nội dung câu hỏi." },
                options: {
                  type: Type.ARRAY,
                  description: "Danh sách 4 lựa chọn trả lời.",
                  items: { type: Type.STRING },
                },
                correctAnswer: { type: Type.STRING, description: "Đáp án đúng, phải là một trong các lựa chọn." },
              },
              required: ['question', 'options', 'correctAnswer'],
            },
          },
        },
      });

      const parsedQuestions = JSON.parse(response.text);

      if (Array.isArray(parsedQuestions) && parsedQuestions.length > 0 && parsedQuestions.every(q => q.question && q.options && q.correctAnswer)) {
        setQuizQuestions(parsedQuestions);
      } else {
        throw new Error("Định dạng câu hỏi không hợp lệ.");
      }
    } catch (e) {
      console.error("Không thể tạo câu hỏi:", e);
      setError('Không thể tạo câu hỏi mới. Sử dụng bộ câu hỏi có sẵn.');
      setQuizQuestions(lesson.questions);
    } finally {
      setIsLoading(false);
    }
  }, [subject.name]);

  const handleSelectLesson = useCallback((lesson: Lesson) => {
    setSelectedLesson(lesson);
    generateQuestions(lesson);
  }, [generateQuestions]);
  
  const handleBack = () => {
    if (selectedLesson) {
      setSelectedLesson(null);
      setQuizQuestions([]);
      setError(null);
    } else {
      onGoHome();
    }
  }

  const renderQuiz = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-50 rounded-lg">
           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
           <p className="mt-4 text-lg font-semibold text-gray-600">Đang tạo câu hỏi mới...</p>
        </div>
      );
    }

    const questionsToDisplay = quizQuestions.length > 0 ? quizQuestions : selectedLesson?.questions ?? [];

    return (
      <>
        {error && <p className="text-center text-sm text-red-600 mb-4">{error}</p>}
        {questionsToDisplay.length > 0 ? (
          <Quiz questions={questionsToDisplay} onComplete={onAddStars} />
        ) : (
          <p>Không có câu hỏi nào cho bài học này.</p>
        )}
      </>
    );
  };
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg animate-fade-in">
      <header className="flex items-center mb-6">
        <button
          onClick={handleBack}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-full mr-4 transition-colors"
        >
          &larr; Quay lại
        </button>
        <div className={`text-4xl mr-4 ${subject.color} p-2 rounded-lg text-white`}>{subject.icon}</div>
        <h1 className="text-3xl font-extrabold">{subject.name}</h1>
      </header>

      {!selectedLesson ? (
        <div>
          <h2 className="text-2xl font-bold mb-4 text-center">Chọn một bài học</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subject.lessons.map((lesson, index) => (
              <div
                key={index}
                onClick={() => handleSelectLesson(lesson)}
                className="bg-gray-50 hover:bg-blue-100 p-6 rounded-xl shadow-sm cursor-pointer transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-blue-300"
              >
                <h3 className="text-xl font-bold text-gray-800">{lesson.title}</h3>
                <p className="text-gray-600 mt-2 line-clamp-2">{lesson.content}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold mb-3">{selectedLesson.title}</h2>
            <img src={selectedLesson.imageUrl} alt={selectedLesson.title} className="w-full h-48 object-cover rounded-lg mb-4" />
            <p className="text-gray-700 leading-relaxed">{selectedLesson.content}</p>
          </div>
          
          <div className="border-t pt-6">
            <h2 className="text-2xl font-bold mb-4">Bài tập vận dụng</h2>
            {renderQuiz()}
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectScreen;
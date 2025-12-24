
import React, { useState, useEffect } from 'react';
import { MOCK_QUESTIONS } from '../constants';
import { Question } from '../types';

const Quiz: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    let timer: any;
    if (started && !finished && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && !finished) {
      handleFinish();
    }
    return () => clearInterval(timer);
  }, [started, finished, timeLeft]);

  const handleStart = () => {
    setStarted(true);
    setCurrentIdx(0);
    setSelectedAnswers(new Array(MOCK_QUESTIONS.length).fill(-1));
    setFinished(false);
    setScore(0);
    setTimeLeft(600);
  };

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIdx] = optionIdx;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIdx < MOCK_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    let newScore = 0;
    selectedAnswers.forEach((ans, idx) => {
      if (ans === MOCK_QUESTIONS[idx].answer) {
        newScore += 1;
      }
    });
    setScore(newScore);
    setFinished(true);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20 bg-white rounded-3xl border border-emerald-100 shadow-sm px-8">
        <i className="fas fa-pencil-alt text-6xl text-emerald-400 mb-6"></i>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">模拟考试模式</h2>
        <p className="text-gray-600 mb-8">
          准备好检验你的学习成果了吗？本套题共 {MOCK_QUESTIONS.length} 道，限时 10 分钟。
        </p>
        <button
          onClick={handleStart}
          className="bg-emerald-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-emerald-600 shadow-lg hover:shadow-xl transition-all"
        >
          开始挑战
        </button>
      </div>
    );
  }

  if (finished) {
    const percentage = Math.round((score / MOCK_QUESTIONS.length) * 100);
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-emerald-100 shadow-lg p-10 text-center">
        <div className="mb-8">
          <div className="inline-block p-4 rounded-full bg-emerald-100 text-emerald-600 mb-4">
            <i className="fas fa-trophy text-4xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">考试完成！</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-gray-50 rounded-2xl">
            <div className="text-sm text-gray-500">得分</div>
            <div className="text-3xl font-bold text-emerald-600">{score} / {MOCK_QUESTIONS.length}</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl">
            <div className="text-sm text-gray-500">正确率</div>
            <div className="text-3xl font-bold text-emerald-600">{percentage}%</div>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="bg-emerald-500 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-600 transition-all"
        >
          再测一次
        </button>
      </div>
    );
  }

  const currentQuestion = MOCK_QUESTIONS[currentIdx];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
        <div className="flex items-center space-x-4">
          <span className="bg-emerald-500 text-white px-3 py-1 rounded-md text-sm font-bold">
            题号 {currentIdx + 1} / {MOCK_QUESTIONS.length}
          </span>
          <span className="text-gray-500 font-medium">学科: {currentQuestion.subject}</span>
        </div>
        <div className={`font-mono font-bold text-lg ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-emerald-700'}`}>
          <i className="far fa-clock mr-2"></i>
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 overflow-hidden">
        <div className="p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-8 leading-relaxed">
            {currentQuestion.title}
          </h3>
          <div className="space-y-4">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center ${
                  selectedAnswers[currentIdx] === i
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-100 hover:border-emerald-200'
                }`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold border ${
                  selectedAnswers[currentIdx] === i ? 'bg-emerald-500 text-white' : 'bg-gray-50 text-gray-400'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-emerald-50 p-6 flex justify-between">
           <button
             disabled={currentIdx === 0}
             onClick={() => setCurrentIdx(currentIdx - 1)}
             className="px-6 py-2 rounded-lg font-bold text-emerald-700 disabled:opacity-30"
           >
             上一题
           </button>
           <button
             onClick={handleNext}
             className="bg-emerald-600 text-white px-10 py-2 rounded-lg font-bold hover:bg-emerald-700 shadow-md"
           >
             {currentIdx === MOCK_QUESTIONS.length - 1 ? '提交试卷' : '下一题'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;

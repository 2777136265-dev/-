
import React, { useState } from 'react';
import { MOCK_QUESTIONS } from '../constants';
import { Subject, Difficulty, Question } from '../types';
import { getAiExplanation } from '../services/geminiService';

const Library: React.FC = () => {
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const filteredQuestions = MOCK_QUESTIONS.filter(q => {
    const matchesSubject = filterSubject === 'All' || q.subject === filterSubject;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleShowAnalysis = async (q: Question) => {
    setSelectedQuestion(q);
    setAiAnalysis(null);
    setLoadingAi(true);
    const analysis = await getAiExplanation(q.title);
    setAiAnalysis(analysis);
    setLoadingAi(false);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <aside className="space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm">
          <h3 className="font-bold text-lg mb-4 flex items-center">
            <i className="fas fa-filter text-emerald-500 mr-2"></i>
            题目筛选
          </h3>
          <div className="space-y-2">
            {['All', ...Object.values(Subject)].map((sub) => (
              <button
                key={sub}
                onClick={() => setFilterSubject(sub)}
                className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                  filterSubject === sub
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-emerald-50'
                }`}
              >
                {sub === 'All' ? '全部学科' : sub}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm">
          <h4 className="font-bold text-blue-800 mb-2">备考秘籍</h4>
          <p className="text-sm text-blue-600 leading-relaxed">
            每天刷题 30 分钟，坚持 21 天，形成学习习惯。遇到难题别担心，点击 AI 解析帮您解答。
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-3 space-y-6">
        <div className="relative">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="搜索题目关键字..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-emerald-100 focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid gap-4">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map(q => (
              <div key={q.id} className="bg-white p-6 rounded-2xl border border-emerald-100 hover:border-emerald-300 transition-all shadow-sm group">
                <div className="flex items-start justify-between mb-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    q.difficulty === Difficulty.EASY ? 'bg-green-100 text-green-700' :
                    q.difficulty === Difficulty.MEDIUM ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {q.difficulty}
                  </span>
                  <span className="text-sm text-gray-400">ID: #{q.id}</span>
                </div>
                <h4 className="text-lg font-medium text-gray-800 mb-4">{q.title}</h4>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => handleShowAnalysis(q)}
                    className="text-emerald-600 text-sm hover:underline flex items-center"
                  >
                    <i className="fas fa-magic mr-1"></i> AI 深度解析
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <i className="fas fa-folder-open text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">没有找到符合条件的题目</p>
            </div>
          )}
        </div>
      </main>

      {/* Modal for AI Analysis */}
      {selectedQuestion && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-50">
              <h3 className="text-xl font-bold text-emerald-800">题目详解</h3>
              <button onClick={() => setSelectedQuestion(null)} className="text-gray-400 hover:text-gray-600">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="p-8 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-bold text-gray-700 mb-2">题目内容：</h4>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-xl">{selectedQuestion.title}</p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-700 mb-2">标准答案与解析：</h4>
                <div className="p-4 bg-emerald-50 rounded-xl">
                  <p className="font-bold text-emerald-700 mb-2">答案：{selectedQuestion.options[selectedQuestion.answer]}</p>
                  <p className="text-emerald-600 text-sm">{selectedQuestion.explanation}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-700 mb-2 flex items-center">
                  <i className="fas fa-robot text-purple-500 mr-2"></i>
                  AI 特级教师点评：
                </h4>
                <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 min-h-[100px] whitespace-pre-wrap text-sm leading-relaxed text-purple-800">
                  {loadingAi ? (
                    <div className="flex items-center justify-center h-20">
                      <i className="fas fa-spinner fa-spin text-purple-500 mr-2"></i>
                      AI 正在思考中...
                    </div>
                  ) : (
                    aiAnalysis
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;

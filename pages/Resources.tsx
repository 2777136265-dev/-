
import React, { useState } from 'react';
import { MOCK_RESOURCES } from '../constants';
import { Subject, StudyResource } from '../types';
import { getResourceAnalysis } from '../services/geminiService';

const Resources: React.FC = () => {
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRes, setSelectedRes] = useState<StudyResource | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const filtered = MOCK_RESOURCES.filter(r => {
    const matchesSubject = filterSubject === 'All' || r.subject === filterSubject;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleShowSummary = async (res: StudyResource) => {
    setSelectedRes(res);
    setAiSummary(null);
    setLoadingAi(true);
    const summary = await getResourceAnalysis(res.title, res.description);
    setAiSummary(summary);
    setLoadingAi(false);
  };

  return (
    <div className="grid lg:grid-cols-4 gap-8">
      {/* Sidebar Filters */}
      <aside className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center text-emerald-800">
            <i className="fas fa-th-large mr-2"></i>
            资料分类
          </h3>
          <div className="space-y-2">
            {['All', ...Object.values(Subject)].map((sub) => (
              <button
                key={sub}
                onClick={() => setFilterSubject(sub)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                  filterSubject === sub
                    ? 'bg-emerald-500 text-white shadow-lg translate-x-1'
                    : 'text-gray-600 hover:bg-emerald-50'
                }`}
              >
                {sub === 'All' ? '全部资源' : sub}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-emerald-600 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
          <i className="fas fa-seedling absolute -bottom-4 -right-4 text-6xl opacity-20"></i>
          <h4 className="font-bold mb-3">知识共享计划</h4>
          <p className="text-xs opacity-80 leading-relaxed">
            我们致力于让优质教育资源流动起来。如果你有整理好的精美笔记，欢迎发送至平台管理员参与共建。
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-3 space-y-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="搜索资料名称或关键字..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-emerald-100 focus:ring-4 focus:ring-emerald-100 outline-none shadow-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="bg-white px-6 py-4 rounded-2xl border border-emerald-100 flex items-center text-emerald-700 font-bold shadow-sm">
            <i className="fas fa-file-invoice mr-2"></i>
            共计 {filtered.length} 份资料
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.length > 0 ? (
            filtered.map(res => (
              <div key={res.id} className="bg-white p-8 rounded-[2rem] border border-emerald-50 hover:border-emerald-300 transition-all shadow-sm hover:shadow-xl group">
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    res.type === 'PDF' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    <i className={`far ${res.type === 'PDF' ? 'fa-file-pdf' : 'fa-file-word'} mr-1`}></i>
                    {res.type} · {res.size}
                  </span>
                  <div className="text-emerald-500 font-bold text-xs bg-emerald-50 px-2 py-1 rounded">
                    {res.subject}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-700 transition-colors">
                  {res.title}
                </h4>
                <p className="text-gray-500 text-sm mb-8 line-clamp-2 leading-relaxed">
                  {res.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center text-xs text-gray-400">
                    <i className="far fa-calendar-alt mr-1"></i> {res.uploadDate}
                    <span className="mx-2">·</span>
                    <i className="fas fa-download mr-1"></i> {res.downloadCount}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleShowSummary(res)}
                      className="text-emerald-600 hover:text-emerald-800 transition-colors p-2"
                      title="AI 预览分析"
                    >
                      <i className="fas fa-magic"></i>
                    </button>
                    <button className="bg-emerald-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-emerald-600 shadow-md transition-all active:scale-95">
                      下载资料
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <i className="fas fa-search-minus text-5xl text-gray-200 mb-4"></i>
              <p className="text-gray-400">换个关键词试试？或者在左侧选择其他学科</p>
            </div>
          )}
        </div>
      </main>

      {/* AI Analysis Modal */}
      {selectedRes && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-emerald-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-3xl rounded-[2.5rem] max-h-[85vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-emerald-50">
              <div className="flex items-center">
                <div className="bg-emerald-500 p-2 rounded-lg text-white mr-3">
                  <i className="fas fa-robot"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-900">AI 智能预览助教</h3>
                  <p className="text-xs text-emerald-600">正在为您解析资料核心价值</p>
                </div>
              </div>
              <button onClick={() => setSelectedRes(null)} className="text-gray-400 hover:text-emerald-600 transition-colors">
                <i className="fas fa-times-circle text-2xl"></i>
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto space-y-8">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                   <i className="fas fa-info-circle text-blue-500 mr-2"></i> 资料概览
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                   <div><span className="text-gray-400">标题：</span> {selectedRes.title}</div>
                   <div><span className="text-gray-400">学科：</span> {selectedRes.subject}</div>
                </div>
                <p className="mt-4 text-gray-600 italic">“ {selectedRes.description} ”</p>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-emerald-800 flex items-center">
                  <i className="fas fa-sparkles text-amber-400 mr-2"></i> AI 特级教师解析：
                </h4>
                <div className="p-6 bg-emerald-50/50 rounded-3xl border border-emerald-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap min-h-[150px]">
                  {loadingAi ? (
                    <div className="flex flex-col items-center justify-center h-32 space-y-4">
                      <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-emerald-600 animate-pulse">正在深度分析资料结构与考点覆盖...</p>
                    </div>
                  ) : (
                    aiSummary
                  )}
                </div>
              </div>

              <div className="flex justify-center pt-4">
                <button 
                  onClick={() => setSelectedRes(null)}
                  className="bg-emerald-600 text-white px-12 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  我知道了，立即下载
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resources;

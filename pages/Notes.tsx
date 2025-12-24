
import React from 'react';

const Notes: React.FC = () => {
  const experiences = [
    { title: '如何在高三一年内提升英语30分？', author: '学霸羊羊', likes: 1205, date: '2024-03-10' },
    { title: '理综错题本整理的高效逻辑分享', author: '清华小羊', likes: 856, date: '2024-03-15' },
    { title: '备考心态调节：如何在压力下保持专注', author: '心理羊老师', likes: 2341, date: '2024-03-20' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">学习心得分享区</h2>
        <p className="text-gray-500">听听考友们的真实经验，少走弯路</p>
      </div>

      <div className="grid gap-6">
        {experiences.map((exp, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm hover:shadow-md transition-all flex justify-between items-center group">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors cursor-pointer">
                {exp.title}
              </h3>
              <div className="flex items-center text-sm text-gray-400 space-x-4">
                <span className="flex items-center"><i className="far fa-user mr-1"></i> {exp.author}</span>
                <span>{exp.date}</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-emerald-600 font-bold text-lg">{exp.likes}</div>
                <div className="text-xs text-gray-400">点赞</div>
              </div>
              <button className="bg-emerald-50 text-emerald-600 p-3 rounded-2xl hover:bg-emerald-100 transition-colors">
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-emerald-600 rounded-[2rem] p-12 text-center text-white shadow-xl">
        <h3 className="text-2xl font-bold mb-4">我有心得要分享</h3>
        <p className="opacity-80 mb-8 max-w-lg mx-auto text-sm">
          你的一个小建议，可能会点亮另一个备考学子的前路。投稿心得，获取平台“优秀共建者”勋章。
        </p>
        <button className="bg-white text-emerald-700 px-10 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all">
          立即投稿
        </button>
      </div>
    </div>
  );
};

export default Notes;

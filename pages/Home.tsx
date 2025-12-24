
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const announcements = [
    { title: '计网作业截止日期提醒', date: '今天' },
    { title: '新增上学期概率论考试真题', date: '昨天' },
    { title: '关于本平台资料上传说明', date: '3天前' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-400 to-teal-500 rounded-[3rem] overflow-hidden p-8 md:p-16 text-white shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <i className="fas fa-users text-[15rem]"></i>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">嘿，同学们！</h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl font-light">
            这是羊羊为大家搭建的专属资料共享空间。
            在这里，你可以找到本专业的课件、学霸笔记、还有那些“不能说的”往年试题。
            祝大家绩点起飞，不挂科！
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/resources" className="bg-white text-emerald-700 px-8 py-3 rounded-full font-bold hover:bg-emerald-50 transition-all shadow-lg">
              去翻翻资料箱
            </Link>
          </div>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Notice Board */}
        <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center text-gray-800">
            <i className="fas fa-bullhorn text-emerald-500 mr-2"></i>
            班级公告
          </h3>
          <div className="space-y-4">
            {announcements.map((ann, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-emerald-50/50 rounded-2xl hover:bg-emerald-50 transition-colors">
                <span className="text-gray-700 font-medium">{ann.title}</span>
                <span className="text-xs text-emerald-600 bg-white px-3 py-1 rounded-full border border-emerald-100">{ann.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution Stats */}
        <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-lg flex flex-col justify-center text-center">
          <div className="mb-4">
            <i className="fas fa-hand-holding-heart text-4xl opacity-50"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">共享精神</h3>
          <p className="text-sm opacity-80 mb-6 leading-relaxed">
            已有 12 位同学贡献了他们的精品笔记。
          </p>
          <div className="text-3xl font-bold mb-2">56 份</div>
          <div className="text-xs opacity-60">班级累计资料量</div>
        </div>
      </div>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          { title: '学霸笔记', icon: 'fa-pen-nib', desc: '由班里的大神们整理，涵盖所有期末重难点。' },
          { title: '往年真题', icon: 'fa-history', desc: '汇总了过去三年的期末卷，考试复习不再抓瞎。' },
          { title: 'AI 导读', icon: 'fa-robot', desc: '学习委员 AI 帮你总结长篇讲义，只看干货。' }
        ].map((feat, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl border border-emerald-50 hover:shadow-md transition-shadow text-center">
            <div className="bg-emerald-100 w-14 h-14 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
              <i className={`fas ${feat.icon} text-xl`}></i>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">{feat.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;


import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-10">
      <section className="text-center">
        <div className="w-24 h-24 rounded-full bg-emerald-500 mx-auto mb-6 flex items-center justify-center text-white text-4xl shadow-xl">
          <i className="fas fa-sheep"></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">写给班里的同学们</h2>
        <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
      </section>

      <article className="bg-white p-10 rounded-[2.5rem] border border-emerald-100 shadow-sm space-y-6 text-gray-700 leading-relaxed">
        <p>
          各位亲爱的战友们：
        </p>
        <p>
          大家好，我是羊羊。之所以建立这个“飞翔的羊羊学习分享”，是因为每次期末考前看到大家都在群里到处求资料、求笔记，效率实在太低。
        </p>
        <p>
          我把平时整理的资料和收集到的往年题都放在了这里，希望能帮大家省下找资料的时间，多刷一道题，多睡一会儿觉。
        </p>
        <p className="font-bold text-emerald-700">
          一些小嘱托：
        </p>
        <ul className="list-disc list-inside space-y-3 ml-4">
          <li>资料仅供咱班同学学习参考，千万<strong>不要发到大群或者外传</strong>，保护好大家的知识结晶。</li>
          <li>如果你也有珍藏的笔记或者想吐槽哪门课，欢迎通过私聊把文件传给我，我会第一时间同步到网站。</li>
          <li>网站集成了 AI 功能，长篇大论的 PDF 没时间看可以点那个“魔法棒”让它帮你总结。</li>
        </ul>
        <p className="pt-6">
          最后，祝大家每一门课都能拿到满意的绩点，我们顶峰相见！
        </p>
        <div className="text-right italic text-emerald-600 font-bold pt-4">
          —— 你们的 羊羊
        </div>
      </article>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-emerald-100 text-center">
          <h4 className="font-bold text-gray-800 mb-2">无偿共享</h4>
          <p className="text-sm text-gray-500">不求回报，只求大家期末全过</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-emerald-100 text-center">
          <h4 className="font-bold text-gray-800 mb-2">持续更新</h4>
          <p className="text-sm text-gray-500">根据课程进度动态增加资源</p>
        </div>
      </div>
    </div>
  );
};

export default About;

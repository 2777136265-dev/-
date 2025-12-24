
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-emerald-100 py-10 mt-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-4 text-sm text-gray-500">
          <p>© {currentYear} 飞翔的羊羊学习分享 版权所有</p>
          <span className="hidden md:inline">|</span>
          <a 
            href="https://beian.miit.gov.cn/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-emerald-600 transition-colors"
          >
            琼ICP备2024123456号
          </a>
          <span className="hidden md:inline">|</span>
          <p className="flex items-center">
            <img src="https://img.alicdn.com/tfs/TB1.._Re7L0gK0jSZFxXXXSqLXa-20-20.png" alt="公安备案" className="mr-1 w-4 h-4" />
            琼公网安备 46000002000000号
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

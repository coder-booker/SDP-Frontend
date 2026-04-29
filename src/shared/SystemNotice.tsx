'use client';

import { useState, useEffect } from 'react';

export default function SystemNotice() {
  // 初始状态设为 false 以避免 Next.js SSR 和 Client 渲染的 Hydration 不匹配
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // 组件挂载后检查 localStorage 是否已经关闭过提示
    const isClosed = localStorage.getItem('hideSystemNotice');
    if (!isClosed) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // 记录用户的关闭行为
    localStorage.setItem('hideSystemNotice', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-6 right-6 z-50 w-80 animate-in fade-in slide-in-from-top-4 duration-300">
      <div className="bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden">
        {/* 顶部装饰条 */}
        <div className="bg-blue-500 h-1 w-full" />
        
        <div className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center">
              <svg className="w-4 h-4 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Notice
            </h3>
            
            {/* 关闭按钮 */}
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md p-1 transition-colors focus:outline-none"
              aria-label="Close"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* 提示内容 */}
          <ul className="mt-3 text-sm text-gray-600 list-disc pl-5 space-y-2">
            <li>First-time use may take a while to load, please be patient.</li>
            <li>For learning purposes only. Please do not overuse to avoid website overload.</li>
            <li>Contact for techinical issues: booker@connect.hku.hk </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
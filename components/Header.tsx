import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-8 text-center border-b border-stone-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-serif font-bold text-stone-900 tracking-tight">
          AI 穿搭主理人
        </h1>
        <p className="mt-2 text-stone-500 font-light tracking-wide">
          拍下“难搞”单品，解锁满分 OOTD 灵感。
        </p>
      </div>
    </header>
  );
};
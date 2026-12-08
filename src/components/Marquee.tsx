import React from 'react';

export const Marquee: React.FC = () => {
  return (
    <div className="bg-[#000000] text-white py-6 overflow-hidden whitespace-nowrap border-y border-[#cfc4c5]/20">
      <div className="inline-block animate-marquee flex items-center">
        <span className="text-xl md:text-2xl lg:text-3xl font-black uppercase px-8 flex items-center gap-8 tracking-wider">
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
        </span>
        <span className="text-xl md:text-2xl lg:text-3xl font-black uppercase px-8 flex items-center gap-8 tracking-wider">
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
          <span>• DEVELOP IT ONCE</span>
          <span className="text-[#3B82F6]">• DEVELOP IT FROM BEST</span>
        </span>
      </div>
    </div>
  );
};

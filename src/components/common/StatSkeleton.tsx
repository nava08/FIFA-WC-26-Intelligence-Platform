import React from 'react';

export const StatSkeleton: React.FC = () => (
  <div className="bg-[#111827] border border-[#1F2937] rounded-[16px] p-5 animate-pulse transition-transform duration-200 hover:scale-[1.02]">
    <div className="h-3 w-20 bg-gray-800 rounded mb-4"></div>
    <div className="h-8 w-16 bg-gray-800 rounded mb-2"></div>
    <div className="h-2 w-full bg-gray-800 rounded"></div>
  </div>
);
import React from 'react';

export const PlayerSkeleton: React.FC = () => (
  <div className="bg-[#111827] border border-[#1F2937] rounded-[16px] p-4 flex items-center justify-between animate-pulse transition-transform duration-200 hover:scale-[1.02]">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
      <div>
        <div className="h-4 w-32 bg-gray-800 rounded mb-2"></div>
        <div className="h-3 w-16 bg-gray-800 rounded"></div>
      </div>
    </div>
    <div className="h-6 w-12 bg-gray-800 rounded"></div>
  </div>
);
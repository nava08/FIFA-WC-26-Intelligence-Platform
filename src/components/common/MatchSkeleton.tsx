import React from 'react';

export const MatchSkeleton: React.FC = () => (
  <div className="bg-[#111827] border border-[#1F2937] rounded-[16px] p-4 animate-pulse transition-transform duration-200 hover:scale-[1.02]">
    <div className="flex justify-between items-center mb-3 border-b border-[#1F2937] pb-2">
      <div className="h-3 w-16 bg-gray-800 rounded"></div>
      <div className="h-3 w-10 bg-gray-800 rounded"></div>
    </div>
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-gray-800 rounded-full"></div>
          <div className="h-4 w-24 bg-gray-800 rounded"></div>
        </div>
        <div className="h-5 w-6 bg-gray-800 rounded"></div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 bg-gray-800 rounded-full"></div>
          <div className="h-4 w-28 bg-gray-800 rounded"></div>
        </div>
        <div className="h-5 w-6 bg-gray-800 rounded"></div>
      </div>
    </div>
  </div>
);
import React from 'react';

const TopBar = () => {
  return (
    <div className="bg-white/30 backdrop-blur-md shadow-lg p-4 flex justify-between items-center rounded-b-2xl">
      <h2 className="text-xl font-bold text-gray-800">Shop Name</h2>
      <div className="flex items-center">
        {/* Icons will be added later */}
        <div className="mr-4 p-2 rounded-full hover:bg-white/50 transition-all duration-300 ease-in-out cursor-pointer">
          <span>🔔</span>
        </div>
        <div className="p-2 rounded-full hover:bg-white/50 transition-all duration-300 ease-in-out cursor-pointer">
          <span>👤</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;

import React from 'react';

const DashboardCard = ({ title, value }) => {
  return (
    <div className="bg-white/50 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out cursor-pointer">
      <h3 className="text-lg font-semibold text-gray-600 mb-2">{title}</h3>
      <p className="text-4xl font-bold text-gray-800">{value}</p>
    </div>
  );
};

export default DashboardCard;

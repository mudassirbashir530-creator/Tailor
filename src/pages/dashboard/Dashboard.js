import React from 'react';
import DashboardCard from '../../components/dashboard/DashboardCard';

const Dashboard = () => {
  const dashboardStats = [
    { title: 'Total Customers', value: '150' },
    { title: 'Active Orders', value: '25' },
    { title: 'Ready Orders', value: '10' },
    { title: 'Pending Payments', value: '5' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {dashboardStats.map((stat) => (
          <DashboardCard key={stat.title} title={stat.title} value={stat.value} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <button className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300 ease-in-out mr-4">Add Customer</button>
        <button className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-600 transition-all duration-300 ease-in-out">Create Order</button>
      </div>
    </div>
  );
};

export default Dashboard;

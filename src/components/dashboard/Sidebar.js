
import React from 'react';

const Sidebar = () => {
  const navItems = ['Dashboard', 'Customers', 'Measurements', 'Orders', 'Invoices', 'Settings', 'Logout'];

  return (
    <div className="w-64 h-screen bg-white/30 backdrop-blur-md shadow-lg rounded-r-2xl">
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">TailorFlow</h2>
      </div>
      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item} className="px-6 py-3">
              <a
                href="#"
                className="flex items-center text-gray-700 hover:text-gray-900 hover:bg-white/50 rounded-lg p-3 transition-all duration-300 ease-in-out"
              >
                {/* Icons will be added later */}
                <span className="ml-4 text-lg">{item}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

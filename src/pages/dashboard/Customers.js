import React, { useState } from 'react';
import AddCustomerModal from '../../components/dashboard/AddCustomerModal';

const Customers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dummyCustomers = [
    { name: 'Aarav Sharma', phone: '9876543210', email: 'aarav.sharma@example.com' },
    { name: 'Diya Patel', phone: '8765432109', email: 'diya.patel@example.com' },
    { name: 'Kabir Singh', phone: '7654321098', email: 'kabir.singh@example.com' },
    { name: 'Anika Gupta', phone: '6543210987', email: 'anika.gupta@example.com' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Customers</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300 ease-in-out">
          Add Customer
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by phone number..."
          className="w-full p-4 rounded-lg bg-white/50 backdrop-blur-md shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ease-in-out"
        />
      </div>

      <div className="bg-white/50 backdrop-blur-md shadow-lg rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/30">
            <tr>
              <th className="p-4 text-left text-gray-600 font-semibold">Name</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Phone</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Email</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyCustomers.map((customer, index) => (
              <tr key={index} className="border-t border-gray-200/50 hover:bg-white/30 transition-all duration-300 ease-in-out">
                <td className="p-4 text-gray-800">{customer.name}</td>
                <td className="p-4 text-gray-800">{customer.phone}</td>
                <td className="p-4 text-gray-800">{customer.email}</td>
                <td className="p-4">
                  <button className="text-blue-500 hover:underline mr-4">Edit</button>
                  <button className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddCustomerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Customers;

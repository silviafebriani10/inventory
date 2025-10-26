import React from 'react';
import { Home, Users, Package, Receipt } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, userRole }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['admin', 'staff'] },
    { id: 'users', label: 'Users', icon: Users, roles: ['admin'] },
    { id: 'barang', label: 'Barang', icon: Package, roles: ['admin', 'staff'] },
    { id: 'transaksi', label: 'Transaksi', icon: Receipt, roles: ['admin', 'staff'] },
  ];

  const filteredItems = menuItems.filter(item => 
    item.roles.includes(userRole)
  );

  return (
    <aside className="w-64 bg-gray-800 text-white">
      <div className="p-6">
        <h2 className="text-lg font-semibold">Menu</h2>
      </div>
      <nav className="mt-6">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-700 transition-colors ${
                activeTab === item.id ? 'bg-gray-700 border-r-2 border-blue-400' : ''
              }`}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
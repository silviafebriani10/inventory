import React from 'react';
import { Users, Package, TrendingUp, TrendingDown } from 'lucide-react';

const Dashboard = ({ users, barang, transaksi }) => {
  const totalUsers = users.length;
  const totalBarang = barang.length;
  const totalStok = barang.reduce((sum, item) => sum + item.stok, 0);
  const transaksiMasuk = transaksi.filter(t => t.jenisTransaksi === 'masuk').length;
  const transaksiKeluar = transaksi.filter(t => t.jenisTransaksi === 'keluar').length;

  const stats = [
    { label: 'Total Users', value: totalUsers, icon: Users, color: 'bg-blue-500' },
    { label: 'Total Barang', value: totalBarang, icon: Package, color: 'bg-green-500' },
    { label: 'Total Stok', value: totalStok, icon: Package, color: 'bg-purple-500' },
    { label: 'Transaksi Masuk', value: transaksiMasuk, icon: TrendingUp, color: 'bg-emerald-500' },
    { label: 'Transaksi Keluar', value: transaksiKeluar, icon: TrendingDown, color: 'bg-red-500' },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg mr-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Barang dengan Stok Rendah</h3>
          <div className="space-y-3">
            {barang.filter(item => item.stok < 20).map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-red-50 rounded">
                <span className="font-medium">{item.namaBarang}</span>
                <span className="text-red-600 font-semibold">{item.stok} unit</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Transaksi Terbaru</h3>
          <div className="space-y-3">
            {transaksi.slice(-5).reverse().map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <span className="font-medium">
                    {barang.find(b => b.id === item.idBarang)?.namaBarang || 'Unknown'}
                  </span>
                  <p className="text-sm text-gray-600">{item.tanggal}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded text-xs ${
                    item.jenisTransaksi === 'masuk' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {item.jenisTransaksi}
                  </span>
                  <p className="text-sm font-semibold">{item.jumlah} unit</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, Filter, TrendingUp, TrendingDown } from 'lucide-react';
import TransaksiForm from './TransaksiForm';
import { JENIS_TRANSAKSI } from '../../utils/constants';

const TransaksiList = ({ transaksi, barang, onSave, onDelete, userRole }) => {
  const [showForm, setShowForm] = useState(false);
  const [editTransaksi, setEditTransaksi] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJenis, setFilterJenis] = useState('');
  const [filterBarang, setFilterBarang] = useState('');

  const filteredTransaksi = transaksi.filter(item => {
    const matchesSearch = 
      item.keterangan?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      barang.find(b => b.id === item.idBarang)?.namaBarang?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesJenis = !filterJenis || item.jenisTransaksi === filterJenis;
    const matchesBarang = !filterBarang || item.idBarang === filterBarang;
    
    return matchesSearch && matchesJenis && matchesBarang;
  });

  const handleAdd = () => {
    setEditTransaksi(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditTransaksi(item);
    setShowForm(true);
  };

  const handleSave = (transaksiData) => {
    onSave(transaksiData);
    setShowForm(false);
    setEditTransaksi(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditTransaksi(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
      onDelete(id);
    }
  };

  const getBarangName = (idBarang) => {
    const item = barang.find(b => b.id === idBarang);
    return item ? item.namaBarang : 'Barang tidak ditemukan';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manajemen Transaksi</h2>
        <button
          onClick={handleAdd}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tambah Transaksi
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari transaksi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Filter Jenis */}
          <div className="relative">
            <Filter className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <select
              value={filterJenis}
              onChange={(e) => setFilterJenis(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Jenis</option>
              <option value={JENIS_TRANSAKSI.MASUK}>Masuk</option>
              <option value={JENIS_TRANSAKSI.KELUAR}>Keluar</option>
            </select>
          </div>

          {/* Filter Barang */}
          <div>
            <select
              value={filterBarang}
              onChange={(e) => setFilterBarang(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Barang</option>
              {barang.map(item => (
                <option key={item.id} value={item.id}>
                  {item.namaBarang}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Transaksi Masuk</p>
              <p className="text-2xl font-bold text-gray-800">
                {transaksi.filter(t => t.jenisTransaksi === JENIS_TRANSAKSI.MASUK).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg mr-4">
              <TrendingDown className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Transaksi Keluar</p>
              <p className="text-2xl font-bold text-gray-800">
                {transaksi.filter(t => t.jenisTransaksi === JENIS_TRANSAKSI.KELUAR).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg mr-4">
              <Filter className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Transaksi</p>
              <p className="text-2xl font-bold text-gray-800">{transaksi.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Barang
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jenis
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jumlah
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Keterangan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransaksi.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    Tidak ada transaksi yang ditemukan
                  </td>
                </tr>
              ) : (
                filteredTransaksi.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(item.tanggal).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getBarangName(item.idBarang)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        item.jenisTransaksi === JENIS_TRANSAKSI.MASUK
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {item.jenisTransaksi === JENIS_TRANSAKSI.MASUK ? (
                          <>
                            <TrendingUp className="mr-1 h-3 w-3" />
                            Masuk
                          </>
                        ) : (
                          <>
                            <TrendingDown className="mr-1 h-3 w-3" />
                            Keluar
                          </>
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {item.jumlah.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                      {item.keterangan || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="text-blue-600 hover:text-blue-900 transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        {userRole === 'admin' && (
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination info */}
        <div className="bg-white px-4 py-3 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-700">
              Menampilkan {filteredTransaksi.length} dari {transaksi.length} transaksi
            </div>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <TransaksiForm
          transaksi={editTransaksi}
          barang={barang}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default TransaksiList;
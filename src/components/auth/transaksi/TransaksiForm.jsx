import React, { useState } from 'react';
import { Save, X, Package, Calendar, Hash, FileText } from 'lucide-react';
import { JENIS_TRANSAKSI } from '../../utils/constants';

const TransaksiForm = ({ transaksi, barang, onSave, onCancel }) => {
  const [form, setForm] = useState({
    idBarang: transaksi?.idBarang || '',
    jenisTransaksi: transaksi?.jenisTransaksi || JENIS_TRANSAKSI.MASUK,
    jumlah: transaksi?.jumlah || '',
    tanggal: transaksi?.tanggal || new Date().toISOString().split('T')[0],
    keterangan: transaksi?.keterangan || ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!form.idBarang) {
      newErrors.idBarang = 'Pilih barang terlebih dahulu';
    }

    if (!form.jumlah || form.jumlah <= 0) {
      newErrors.jumlah = 'Jumlah harus lebih dari 0';
    }

    if (!form.tanggal) {
      newErrors.tanggal = 'Tanggal harus diisi';
    }

    // Validasi stok untuk transaksi keluar
    if (form.jenisTransaksi === JENIS_TRANSAKSI.KELUAR && form.idBarang && form.jumlah) {
      const selectedBarang = barang.find(b => b.id === form.idBarang);
      if (selectedBarang && parseInt(form.jumlah) > selectedBarang.stok) {
        newErrors.jumlah = `Stok tidak mencukupi. Stok tersedia: ${selectedBarang.stok}`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({
        ...form,
        jumlah: parseInt(form.jumlah),
        id: transaksi?.id || Date.now().toString()
      });
    }
  };

  const selectedBarang = barang.find(b => b.id === form.idBarang);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-800">
            {transaksi ? 'Edit Transaksi' : 'Tambah Transaksi'}
          </h3>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Pilih Barang */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Package className="inline h-4 w-4 mr-1" />
              Barang
            </label>
            <select
              value={form.idBarang}
              onChange={(e) => setForm({...form, idBarang: e.target.value})}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.idBarang ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Pilih Barang</option>
              {barang.map(item => (
                <option key={item.id} value={item.id}>
                  {item.namaBarang} (Stok: {item.stok})
                </option>
              ))}
            </select>
            {errors.idBarang && (
              <p className="text-red-500 text-xs mt-1">{errors.idBarang}</p>
            )}
          </div>

          {/* Jenis Transaksi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jenis Transaksi
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value={JENIS_TRANSAKSI.MASUK}
                  checked={form.jenisTransaksi === JENIS_TRANSAKSI.MASUK}
                  onChange={(e) => setForm({...form, jenisTransaksi: e.target.value})}
                  className="mr-2"
                />
                <span className="text-green-600 font-medium">Masuk</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value={JENIS_TRANSAKSI.KELUAR}
                  checked={form.jenisTransaksi === JENIS_TRANSAKSI.KELUAR}
                  onChange={(e) => setForm({...form, jenisTransaksi: e.target.value})}
                  className="mr-2"
                />
                <span className="text-red-600 font-medium">Keluar</span>
              </label>
            </div>
          </div>

          {/* Jumlah */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Hash className="inline h-4 w-4 mr-1" />
              Jumlah
            </label>
            <input
              type="number"
              min="1"
              value={form.jumlah}
              onChange={(e) => setForm({...form, jumlah: e.target.value})}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.jumlah ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Masukkan jumlah"
            />
            {errors.jumlah && (
              <p className="text-red-500 text-xs mt-1">{errors.jumlah}</p>
            )}
            {selectedBarang && form.jenisTransaksi === JENIS_TRANSAKSI.KELUAR && (
              <p className="text-gray-500 text-xs mt-1">
                Stok tersedia: {selectedBarang.stok} unit
              </p>
            )}
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="inline h-4 w-4 mr-1" />
              Tanggal
            </label>
            <input
              type="date"
              value={form.tanggal}
              onChange={(e) => setForm({...form, tanggal: e.target.value})}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.tanggal ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.tanggal && (
              <p className="text-red-500 text-xs mt-1">{errors.tanggal}</p>
            )}
          </div>

          {/* Keterangan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FileText className="inline h-4 w-4 mr-1" />
              Keterangan
            </label>
            <textarea
              value={form.keterangan}
              onChange={(e) => setForm({...form, keterangan: e.target.value})}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Keterangan tambahan (opsional)"
            />
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Save className="mr-2 h-4 w-4" />
              Simpan
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransaksiForm;
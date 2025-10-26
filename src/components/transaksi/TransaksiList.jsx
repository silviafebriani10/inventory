import TransaksiItem from './TransaksiItem';
import './TransaksiList.css';

const TransaksiList = ({ items, barangList }) => {
  const getBarangName = (id) => {
    const barang = barangList.find(b => b.id === id);
    return barang ? `${barang.namaBarang} (${barang.kategori})` : 'Unknown';
  };

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Barang</th>
            <th>Jenis</th>
            <th>Jumlah</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <TransaksiItem 
              key={item.id} 
              item={item} 
              getBarangName={getBarangName} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransaksiList;
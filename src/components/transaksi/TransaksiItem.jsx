import './TransaksiItem.css';

const TransaksiItem = ({ item, getBarangName }) => {
  const jenisClass = item.jenisTransaksi === 'masuk' ? 'masuk' : 'keluar';
  
  return (
    <tr>
      <td>{new Date(item.tanggal).toLocaleString()}</td>
      <td>{getBarangName(item.idBarang)}</td>
      <td>
        <span className={`badge ${jenisClass}`}>
          {item.jenisTransaksi}
        </span>
      </td>
      <td>{item.jumlah}</td>
      <td>{item.keterangan || '-'}</td>
    </tr>
  );
};

export default TransaksiItem;
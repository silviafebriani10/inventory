import BarangItem from './BarangItem';
import './BarangList.css';

const BarangList = ({ items, onEdit, onDelete, canEdit }) => {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Nama Barang</th>
            <th>Kategori</th>
            <th>Stok</th>
            <th>Lokasi</th>
            {canEdit && <th>Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <BarangItem 
              key={item.id} 
              item={item} 
              onEdit={onEdit} 
              onDelete={onDelete} 
              canEdit={canEdit} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BarangList;
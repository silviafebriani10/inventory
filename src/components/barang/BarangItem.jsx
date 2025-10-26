import './BarangItem.css';

const BarangItem = ({ item, onEdit, onDelete, canEdit }) => {
  return (
    <tr>
      <td>{item.namaBarang}</td>
      <td>{item.kategori}</td>
      <td>{item.stok}</td>
      <td>{item.lokasi}</td>
      {canEdit && (
        <td>
          <div className="action-buttons">
            <button 
              onClick={() => onEdit(item)} 
              className="button button-secondary button-small"
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(item.id)} 
              className="button button-danger button-small"
            >
              Hapus
            </button>
          </div>
        </td>
      )}
    </tr>
  );
};

export default BarangItem;
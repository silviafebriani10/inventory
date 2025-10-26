import React from 'react';
import { Modal, Descriptions, Tag } from 'antd';

const BarangDetailModal = ({ visible, onCancel, data }) => {
  return (
    <Modal
      title="Detail Barang"
      visible={visible}
      onCancel={onCancel}
      footer={null}
      width={800}
    >
      <Descriptions bordered column={2}>
        <Descriptions.Item label="Kode Barang">{data?.kode_barang}</Descriptions.Item>
        <Descriptions.Item label="Nama Barang">{data?.nama_barang}</Descriptions.Item>
        <Descriptions.Item label="Kategori">
          <Tag color="blue">{data?.kategori}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Stok">
          <Tag color={data?.stok < 10 ? 'red' : 'green'}>{data?.stok}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Lokasi">{data?.lokasi}</Descriptions.Item>
        <Descriptions.Item label="Deskripsi">{data?.deskripsi}</Descriptions.Item>
      </Descriptions>

      {data?.spesifikasi?.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Spesifikasi</h3>
          <Descriptions bordered column={2}>
            {data.spesifikasi.map((spec, index) => (
              <React.Fragment key={index}>
                <Descriptions.Item label={spec.nama}>{spec.nilai}</Descriptions.Item>
              </React.Fragment>
            ))}
          </Descriptions>
        </>
      )}
    </Modal>
  );
};

export default BarangDetailModal;
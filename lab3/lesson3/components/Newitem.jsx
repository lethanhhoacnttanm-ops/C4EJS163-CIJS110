import React from 'react';
import { Modal } from 'antd';

const NewItem = ({ isOpen, onClose }) => {
  return (
    <Modal
      title="Thêm công việc mới"
      open={isOpen}       
      onOk={onClose}     
      onCancel={onClose} 
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Tiêu đề (Title)" style={{ padding: '8px' }} />
        <textarea placeholder="Mô tả (Description)" style={{ padding: '8px' }} />
      </div>
    </Modal>
  );
}
export default NewItem;
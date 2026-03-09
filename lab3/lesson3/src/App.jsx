import React, { useState } from 'react';
import dayjs from 'dayjs';
import { Button, Input, Modal, Form, Select, DatePicker } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { tasks as initialTasks, taskStatus, users, flags } from '../components/data';
import KanbanColumn from '../components/KanbanColumn';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // State lưu task đang được chỉnh sửa
  const [form] = Form.useForm();

  // Yêu cầu 2: Filter tìm kiếm
  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchText.toLowerCase()) || 
    t.description.toLowerCase().includes(searchText.toLowerCase())
  );

  // Mở modal để thêm mới
  const handleOpenAddModal = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Yêu cầu 5: Mở modal để Edit và đổ dữ liệu cũ vào Form
  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
    // Đưa dữ liệu vào form, lưu ý deadline phải chuyển sang dayjs để DatePicker hiển thị được
    form.setFieldsValue({
      ...task,
      deadline: task.deadline ? dayjs(task.deadline) : null
    });
  };

  // Yêu cầu 4 & 5: Lưu Task (Cả thêm mới và Cập nhật)
  const handleSave = (values) => {
    const formattedDeadline = values.deadline ? values.deadline.toDate() : new Date();

    if (editingTask) {
      // Logic Cập nhật (Edit)
      const updatedTasks = tasks.map(t => 
        t.taskId === editingTask.taskId 
          ? { ...t, ...values, deadline: formattedDeadline } 
          : t
      );
      setTasks(updatedTasks);
    } else {
      // Logic Thêm mới (Add)
      const newTask = {
        ...values,
        taskId: Date.now(),
        deadline: formattedDeadline,
        flagId: values.flagId || 1,
        assignedTo: values.assignedTo || 1,
        statusId: values.statusId || 1
      };
      setTasks([...tasks, newTask]);
    }

    setIsModalOpen(false);
    form.resetFields();
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="search-box">
          <Input 
            prefix={<SearchOutlined />} 
            placeholder="Search Items" 
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenAddModal}>
          New Item
        </Button>
      </header>

      <div className="kanban-board">
        {taskStatus.map(status => (
          <KanbanColumn 
            key={status.statusId} 
            status={status} 
            tasks={filteredTasks.filter(t => t.statusId === status.statusId)}
            users={users}
            flags={flags}
            onEditTask={handleEditClick} // Truyền function handleEdit xuống Component con
          />
        ))}
      </div>

      <Modal 
        title={editingTask ? "Edit Task" : "Save Task"} 
        open={isModalOpen} 
        onCancel={() => {
            setIsModalOpen(false);
            setEditingTask(null);
            form.resetFields();
        }}
        footer={null}
      >
        <Form 
          form={form} 
          layout="vertical" 
          onFinish={handleSave}
          initialValues={{ flagId: 1, assignedTo: 1, statusId: 1 }}
        >
          <div className="form-row">
            <Form.Item 
                name="title" 
                label="Title" 
                rules={[{ required: true, message: 'Vui lòng nhập Title!' }]}
            >
              <Input placeholder="Type title of task" />
            </Form.Item>
            <Form.Item name="deadline" label="End Date">
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </div>

          <Form.Item name="description" label="Description">
            <Input.TextArea placeholder="Type description..." />
          </Form.Item>

          <div className="form-row">
            <Form.Item name="assignedTo" label="Assign" style={{ flex: 1 }}>
              <Select options={users.map(u => ({ label: u.name, value: u.userId }))} />
            </Form.Item>
            
            <Form.Item name="statusId" label="Status" style={{ flex: 1 }}>
               <Select options={taskStatus.map(s => ({ label: s.name, value: s.statusId }))} />
            </Form.Item>
          </div>

          <Form.Item name="flagId" label="Priority (Flag)">
             <Select options={flags.map(f => ({ label: f.name, value: f.flagId }))} />
          </Form.Item>

          <div className="modal-footer">
            <Button onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="primary" htmlType="submit" style={{ backgroundColor: '#7B61FF' }}>
              {editingTask ? "Update" : "Save"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
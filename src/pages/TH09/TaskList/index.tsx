import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Input, Select, Popconfirm, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import TaskModal from '../components/TaskModal';

const { Search } = Input;
const { Option } = Select;

const TaskList = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  
  // States cho Lọc và Tìm kiếm
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

useEffect(() => {
    const localData = localStorage.getItem('my_tasks');
    // Kiểm tra nếu đã có dữ liệu thì load lên
    if (localData && JSON.parse(localData).length > 0) {
      setTasks(JSON.parse(localData));
    } else {
      // Nếu chưa có dữ liệu, tự động nạp dữ liệu mẫu
      const mockTasks = [
        {
          id: '1',
          name: 'Viết báo cáo An toàn Bảo mật',
          description: 'Hoàn thành báo cáo 25 trang về Data Integrity và tấn công MITM',
          deadline: '2026-04-30', 
          priority: 'Cao',
          status: 'Hoàn thành',
          tag: 'Documentation'
        },
        {
          id: '2',
          name: 'Cập nhật WBS Quản lý phòng khám thú y',
          description: 'Rà soát lại tiến độ và cấu trúc phân rã công việc',
          deadline: '2026-05-10',
          priority: 'Trung bình',
          status: 'Đang làm',
          tag: 'Management'
        },
        {
          id: '3',
          name: 'Review tiến độ task của Hương',
          description: 'Kiểm tra lại cấu trúc folder, routes và các API',
          deadline: '2026-05-08',
          priority: 'Cao',
          status: 'Cần làm',
          tag: 'Review'
        },
        {
          id: '4',
          name: 'Chuẩn bị demo MIMT',
          description: 'Chạy thử các luồng chức năng đảm bảo không có bug trước khi demo.',
          deadline: '2026-05-12',
          priority: 'Cao',
          status: 'Cần làm',
          tag: 'Academic'
        }
      ];
      setTasks(mockTasks);
      localStorage.setItem('my_tasks', JSON.stringify(mockTasks));
    }
  }, []);

  const saveToLocal = (newTasks: any[]) => {
    setTasks(newTasks);
    localStorage.setItem('my_tasks', JSON.stringify(newTasks));
  };

  const handleAddOrEdit = (values: any) => {
    if (editingTask) {
      const newTasks = tasks.map(t => t.id === editingTask.id ? { ...t, ...values } : t);
      saveToLocal(newTasks);
      message.success('Cập nhật thành công!');
    } else {
      const newTask = { ...values, id: Date.now().toString() };
      saveToLocal([newTask, ...tasks]);
      message.success('Thêm thành công!');
    }
    setIsModalVisible(false);
  };

  const handleDelete = (id: string) => {
    const newTasks = tasks.filter(t => t.id !== id);
    saveToLocal(newTasks);
    message.success('Đã xóa task!');
  };

  const columns = [
    { title: 'Tên task', dataIndex: 'name', key: 'name' },
    { title: 'Mô tả', dataIndex: 'description', key: 'description' },
    { 
      title: 'Deadline', 
      dataIndex: 'deadline', 
      key: 'deadline',
      sorter: (a: any, b: any) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    },
    { 
      title: 'Mức độ', 
      dataIndex: 'priority', 
      key: 'priority',
      render: (prio: string) => {
        let color = prio === 'Cao' ? 'red' : prio === 'Trung bình' ? 'orange' : 'green';
        return <Tag color={color}>{prio}</Tag>;
      }
    },
    { title: 'Tag', dataIndex: 'tag', key: 'tag' },
    { title: 'Trạng thái', dataIndex: 'status', key: 'status' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => { setEditingTask(record); setIsModalVisible(true); }} />
          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Logic Lọc & Tìm kiếm
  const filteredTasks = tasks.filter(t => {
    const matchName = t.name.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = filterStatus ? t.status === filterStatus : true;
    return matchName && matchStatus;
  });

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Space>
          <Search placeholder="Tìm theo tên task" onSearch={setSearchText} onChange={e => setSearchText(e.target.value)} style={{ width: 250 }} />
          <Select placeholder="Lọc theo trạng thái" style={{ width: 150 }} allowClear onChange={setFilterStatus}>
            <Option value="Cần làm">Cần làm</Option>
            <Option value="Đang làm">Đang làm</Option>
            <Option value="Hoàn thành">Hoàn thành</Option>
          </Select>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingTask(null); setIsModalVisible(true); }}>
          Thêm Task
        </Button>
      </div>

      <Table columns={columns} dataSource={filteredTasks} rowKey="id" />

      <TaskModal 
        visible={isModalVisible} 
        onCancel={() => setIsModalVisible(false)} 
        onFinish={handleAddOrEdit} 
        initialValues={editingTask} 
      />
    </div>
  );
};

export default TaskList;
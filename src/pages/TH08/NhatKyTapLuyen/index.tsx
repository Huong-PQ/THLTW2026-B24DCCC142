import React, { useState } from 'react';
import { Card, Table, Button, Space, Input, Select, DatePicker, Popconfirm, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import WorkoutModal from './components/WorkoutModal';

const { RangePicker } = DatePicker;

const NhatKyTapLuyen: React.FC = () => {
  const [data, setData] = useState([
    { id: 1, date: '2023-10-25', type: 'Cardio', duration: 45, calories: 300, notes: 'Chạy công viên', status: 'Hoàn thành' },
    { id: 2, date: '2023-10-24', type: 'Strength', duration: 60, calories: 400, notes: 'Đẩy ngực', status: 'Hoàn thành' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);

  const handleDelete = (id: number) => {
    setData(data.filter((item) => item.id !== id));
    message.success('Đã xóa buổi tập');
  };

  const handleFinish = (values: any) => {
    if (editingRecord) {
      setData(data.map((item) => (item.id === editingRecord.id ? { ...item, ...values } : item)));
      message.success('Cập nhật thành công');
    } else {
      setData([{ id: Date.now(), ...values }, ...data]);
      message.success('Thêm mới thành công');
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date', key: 'date' },
    { title: 'Loại bài tập', dataIndex: 'type', key: 'type', render: (text: string) => <Tag color="blue">{text}</Tag> },
    { title: 'Thời lượng (phút)', dataIndex: 'duration', key: 'duration' },
    { title: 'Calo đốt', dataIndex: 'calories', key: 'calories' },
    { title: 'Ghi chú', dataIndex: 'notes', key: 'notes' },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Hoàn thành' ? 'success' : 'error'}>{status}</Tag>
      )
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => { setEditingRecord(record); setIsModalOpen(true); }} />
          <Popconfirm title="Bạn có chắc chắn muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Card title="Nhật ký tập luyện">
        {/* Bộ lọc */}
        <Space style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Space>
            <Input.Search placeholder="Tìm theo tên bài tập..." allowClear style={{ width: 250 }} />
            <Select placeholder="Lọc loại bài tập" style={{ width: 150 }} allowClear>
              <Select.Option value="Cardio">Cardio</Select.Option>
              <Select.Option value="Strength">Strength</Select.Option>
            </Select>
            <RangePicker />
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingRecord(null); setIsModalOpen(true); }}>
            Thêm buổi tập
          </Button>
        </Space>

        <Table columns={columns} dataSource={data} rowKey="id" />
      </Card>

      <WorkoutModal
        visible={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onFinish={handleFinish}
        initialData={editingRecord}
      />
    </div>
  );
};

export default NhatKyTapLuyen;
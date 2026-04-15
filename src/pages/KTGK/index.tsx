import React, { useState } from 'react';
import { Table, Button, Space, Popconfirm, Tooltip, Input, Card, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import ModalPhongHoc, { Room } from './components/ModalPhongHoc';

// Dữ liệu mẫu (Mock data) để chạy giao diện
const initialData: Room[] = [
  { id: 'P101', name: 'Phòng thực hành mạng', capacity: 25, type: 'Thực hành', manager: 'Nguyễn Văn A' },
  { id: 'H202', name: 'Hội trường lớn', capacity: 150, type: 'Hội trường', manager: 'Trần Thị B' },
  { id: 'L301', name: 'Phòng học lý thuyết 1', capacity: 40, type: 'Lý thuyết', manager: 'Lê Văn C' },
];

const PhongHoc: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(initialData);
  const [searchText, setSearchText] = useState('');
  
  // Trạng thái quản lý Modal bật/tắt
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  // Xử lý tìm kiếm
  const filteredRooms = rooms.filter(room => 
    room.id.toLowerCase().includes(searchText.toLowerCase()) ||
    room.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleAdd = () => {
    setEditingRoom(null);
    setIsModalVisible(true);
  };

  const handleEdit = (record: Room) => {
    setEditingRoom(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setRooms(rooms.filter(item => item.id !== id));
    message.success('Xóa phòng học thành công!');
  };

  const handleSave = (values: Room) => {
    if (editingRoom) {
      setRooms(rooms.map(item => item.id === editingRoom.id ? { ...item, ...values } : item));
      message.success('Cập nhật thông tin thành công!');
    } else {
      setRooms([...rooms, values]);
      message.success('Thêm mới phòng học thành công!');
    }
    setIsModalVisible(false);
  };

  // Cấu hình các cột của Bảng
  const columns: ColumnsType<Room> = [
    {
      title: 'Mã phòng',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Tên phòng',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số chỗ ngồi',
      dataIndex: 'capacity',
      key: 'capacity',
      sorter: (a, b) => a.capacity - b.capacity, // Bật tính năng sắp xếp
    },
    {
      title: 'Loại phòng',
      dataIndex: 'type',
      key: 'type',
      filters: [
        { text: 'Lý thuyết', value: 'Lý thuyết' },
        { text: 'Thực hành', value: 'Thực hành' },
        { text: 'Hội trường', value: 'Hội trường' },
      ],
      onFilter: (value, record) => record.type === value, // Bật tính năng lọc
    },
    {
      title: 'Người phụ trách',
      dataIndex: 'manager',
      key: 'manager',
      filters: [
        { text: 'Nguyễn Văn A', value: 'Nguyễn Văn A' },
        { text: 'Trần Thị B', value: 'Trần Thị B' },
        { text: 'Lê Văn C', value: 'Lê Văn C' },
      ],
      onFilter: (value, record) => record.manager === value, // Bật tính năng lọc
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => {
        const canDelete = record.capacity < 30; // Rule: Chỉ xóa phòng dưới 30 chỗ
        
        return (
          <Space size="middle">
            <Button type="primary" ghost icon={<EditOutlined />} onClick={() => handleEdit(record)}>
              Sửa
            </Button>
            
            {canDelete ? (
              <Popconfirm
                title="Bạn có chắc chắn muốn xóa phòng học này không?"
                onConfirm={() => handleDelete(record.id)}
                okText="Đồng ý xóa"
                cancelText="Hủy"
              >
                <Button danger icon={<DeleteOutlined />}>Xóa</Button>
              </Popconfirm>
            ) : (
              <Tooltip title="Chỉ được phép xóa phòng có dưới 30 chỗ ngồi">
                <Button danger disabled icon={<DeleteOutlined />}>Xóa</Button>
              </Tooltip>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <Card title={<h2 style={{ margin: 0 }}>Quản lý Danh sách Phòng học</h2>}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <Input
          placeholder="Nhập mã hoặc tên phòng để tìm kiếm..."
          prefix={<SearchOutlined />}
          style={{ width: 350 }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm phòng học mới
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredRooms}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        bordered
      />

      <ModalPhongHoc
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSave={handleSave}
        initialData={editingRoom}
        existingRooms={rooms}
      />
    </Card>
  );
};

export default PhongHoc;
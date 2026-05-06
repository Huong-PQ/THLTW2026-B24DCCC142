import React, { useState } from 'react';
import { Card, Table, Button, Space, Popconfirm, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import MetricModal from './components/MetricModal';

const ChiSoSucKhoe: React.FC = () => {
  const [data, setData] = useState([
    { id: 1, date: '2023-10-25', weight: 65, height: 170, heartRate: 68, sleep: 7.5 },
    { id: 2, date: '2023-10-20', weight: 85, height: 165, heartRate: 72, sleep: 6 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);

  // Hàm xử lý logic tính BMI và trả về render phù hợp
  const renderBMI = (weight: number, height: number) => {
    const heightInMeter = height / 100;
    const bmi = +(weight / (heightInMeter * heightInMeter)).toFixed(1);
    
    let color = 'blue'; // Mặc định Thiếu cân (< 18.5)
    let label = 'Thiếu cân';

    if (bmi >= 18.5 && bmi <= 24.9) {
      color = 'green';
      label = 'Bình thường';
    } else if (bmi >= 25 && bmi <= 29.9) {
      color = 'gold'; // Vàng
      label = 'Thừa cân';
    } else if (bmi >= 30) {
      color = 'red';
      label = 'Béo phì';
    }

    return (
      <Space>
        <strong>{bmi}</strong>
        <Tag color={color}>{label}</Tag>
      </Space>
    );
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date', key: 'date' },
    { title: 'Cân nặng (kg)', dataIndex: 'weight', key: 'weight' },
    { title: 'Chiều cao (cm)', dataIndex: 'height', key: 'height' },
    { 
      title: 'BMI', 
      key: 'bmi', 
      render: (_: any, record: any) => renderBMI(record.weight, record.height) 
    },
    { title: 'Nhịp tim nghỉ (bpm)', dataIndex: 'heartRate', key: 'heartRate' },
    { title: 'Giờ ngủ', dataIndex: 'sleep', key: 'sleep', render: (val: number) => `${val}h` },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => { setEditingRecord(record); setIsModalOpen(true); }} />
          <Popconfirm title="Xóa chỉ số này?" onConfirm={() => setData(data.filter(i => i.id !== record.id))}>
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Card 
        title="Nhật ký chỉ số sức khỏe" 
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingRecord(null); setIsModalOpen(true); }}>
            Thêm chỉ số
          </Button>
        }
      >
        <Table columns={columns} dataSource={data} rowKey="id" />
      </Card>

      <MetricModal
        visible={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onFinish={(values) => {
          if (editingRecord) {
            setData(data.map(item => item.id === editingRecord.id ? { ...item, ...values } : item));
          } else {
            setData([{ id: Date.now(), ...values }, ...data]);
          }
          setIsModalOpen(false);
          message.success('Lưu thành công');
        }}
        initialData={editingRecord}
      />
    </div>
  );
};

export default ChiSoSucKhoe;
import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, Tag, Popconfirm, message, Modal, Form, Input, InputNumber, Select, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { request } from 'umi';

const { Title } = Typography;
const { Option } = Select;

const AdminDestinations = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await request('/api/destinations');
    setData(res);
    setLoading(false);
  };

  const handleDelete = (id: number) => {
    setData(data.filter(item => item.id !== id));
    message.success('Đã xóa thành công!');
  };

  // Mở Modal Thêm hoặc Sửa
  const openModal = (record?: any) => {
    setIsModalOpen(true);
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        food: record.costs?.food,
        lodging: record.costs?.lodging,
        transport: record.costs?.transport,
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
  };

  // Xử lý khi ấn Lưu trong Modal
  const handleSave = () => {
    form.validateFields().then(values => {
      const newCosts = { food: values.food, lodging: values.lodging, transport: values.transport };
      const calculatedPrice = (values.food || 0) + (values.lodging || 0) + (values.transport || 0);
      
      const newRecord = {
        ...values,
        costs: newCosts,
        price: calculatedPrice,
      };

      if (editingId) {
        setData(data.map(item => item.id === editingId ? { ...item, ...newRecord } : item));
        message.success('Cập nhật điểm đến thành công!');
      } else {
        setData([...data, { id: Date.now(), ...newRecord }]);
        message.success('Thêm mới điểm đến thành công!');
      }
      setIsModalOpen(false);
    });
  };

  const columns = [
    { title: 'Tên địa điểm', dataIndex: 'name', key: 'name' },
    { title: 'Vị trí', dataIndex: 'location', key: 'location' },
    { 
      title: 'Loại hình', 
      dataIndex: 'type', 
      key: 'type',
      render: (type: string) => <Tag color="blue">{type}</Tag>
    },
    { 
      title: 'Tổng chi phí', 
      dataIndex: 'price', 
      key: 'price',
      render: (price: number) => `${(price || 0).toLocaleString('vi-VN')} đ`
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => openModal(record)}>Sửa</Button>
          <Popconfirm title="Xóa địa điểm này?" onConfirm={() => handleDelete(record.id)} okText="Có" cancelText="Không">
            <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col><Title level={3} style={{ margin: 0 }}>Quản lý điểm đến</Title></Col>
        <Col><Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>Thêm mới</Button></Col>
      </Row>
      
      <Table columns={columns} dataSource={data} rowKey="id" loading={loading} pagination={{ pageSize: 5 }} />

      {/* Modal Form Thêm/Sửa */}
      <Modal 
        title={editingId ? "Sửa điểm đến" : "Thêm điểm đến mới"} 
        visible={isModalOpen} 
        onOk={handleSave} 
        onCancel={() => setIsModalOpen(false)}
        okText="Lưu lại"
        cancelText="Hủy"
        width={600}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Tên địa điểm" rules={[{ required: true }]}><Input /></Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="location" label="Vị trí (Tỉnh/Thành)" rules={[{ required: true }]}><Input /></Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
                <Select><Option value="biển">Biển</Option><Option value="núi">Núi</Option><Option value="thành phố">Thành phố</Option></Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="imageUrl" label="Link ảnh URL"><Input /></Form.Item>
            </Col>
          </Row>
          <Title level={5} style={{ marginTop: 8 }}>Mức chi dự kiến (VND)</Title>
          <Row gutter={16}>
            <Col span={8}><Form.Item name="food" label="Ăn uống"><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={8}><Form.Item name="lodging" label="Lưu trú"><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={8}><Form.Item name="transport" label="Di chuyển"><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminDestinations;
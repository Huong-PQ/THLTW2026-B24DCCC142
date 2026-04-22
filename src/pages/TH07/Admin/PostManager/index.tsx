import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, Tag, Select, Input, Space, Modal, Form } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import type { Post } from '@/services/blogService';

export default () => {
  const { list, fetchPosts, createPost, editPost, removePost } = useModel('blog');
  const [form] = Form.useForm();
  
  // States
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  useEffect(() => { fetchPosts(); }, []);

  // Lọc dữ liệu cho Table
  const tableData = list.filter((p: Post) => {
    const matchTitle = p.title.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = filterStatus ? p.status === filterStatus : true;
    return matchTitle && matchStatus;
  });

  // Mở Modal Thêm/Sửa
  const openModal = (record?: Post) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record); // Điền sẵn thông tin cũ
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  // Submit Form
  const handleOk = async () => {
    const values = await form.validateFields();
    if (editingId) {
      await editPost(editingId, values);
    } else {
      await createPost(values);
    }
    setIsModalVisible(false);
  };

  const columns = [
    { title: 'Tiêu đề', dataIndex: 'title', width: '30%' },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status', 
      render: (s: string) => <Tag color={s === 'Published' ? 'green' : 'orange'}>{s}</Tag> 
    },
    { 
      title: 'Thẻ', 
      dataIndex: 'tags', 
      render: (tags: string[]) => tags?.map(t => <Tag key={t}>{t}</Tag>) 
    },
    { title: 'Lượt xem', dataIndex: 'views' },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
    {
      title: 'Hành động',
      render: (_: any, record: Post) => (
        <Space>
          <Button type="primary" ghost icon={<EditOutlined />} onClick={() => openModal(record)} />
          <Popconfirm title="Xóa bài viết này?" onConfirm={() => removePost(record.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff' }}>
      <Space style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
        <Space>
          <Input.Search placeholder="Tìm theo tiêu đề..." onChange={e => setSearchText(e.target.value)} allowClear />
          <Select placeholder="Lọc trạng thái" allowClear onChange={setFilterStatus} style={{ width: 150 }}>
            <Select.Option value="Published">Đã đăng</Select.Option>
            <Select.Option value="Draft">Nháp</Select.Option>
          </Select>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>Thêm bài viết</Button>
      </Space>

      <Table dataSource={tableData} columns={columns} rowKey="id" />

      <Modal title={editingId ? 'Sửa bài viết' : 'Thêm bài viết mới'} visible={isModalVisible} onOk={handleOk} onCancel={() => setIsModalVisible(false)} width={800} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="slug" label="Slug (URL)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="avatar" label="Ảnh đại diện (URL)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="summary" label="Tóm tắt"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true }]}><Input.TextArea rows={6} /></Form.Item>
          <Form.Item name="tags" label="Thẻ (Tags)"><Select mode="tags" placeholder="Nhập tên thẻ" /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="Draft"><Select><Select.Option value="Draft">Nháp</Select.Option><Select.Option value="Published">Đã đăng</Select.Option></Select></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
import React, { useEffect, useState } from 'react';
import { Table, Tag, Card, Button, Space, Popconfirm, Modal, Form, Input } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

export default () => {
  const { list, tagList, fetchPosts, fetchTags, createTag, editTag, removeTag } = useModel('blog');
  const [form] = Form.useForm();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
    fetchTags();
  }, []);

  // Đếm số bài viết đang dùng thẻ này
  const getTagUsageCount = (tagName: string) => {
    return list.filter(post => post.tags?.includes(tagName)).length;
  };

  // Chuẩn bị dữ liệu cho Table
  const tableData = tagList.map((tag, index) => ({
    id: index,
    name: tag,
    usageCount: getTagUsageCount(tag)
  }));

  // Xử lý Modal Thêm / Sửa
  const openModal = (tag?: string) => {
    if (tag) {
      setEditingTag(tag);
      form.setFieldsValue({ name: tag });
    } else {
      setEditingTag(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    if (editingTag) {
      await editTag(editingTag, values.name); // Sửa tên
    } else {
      await createTag(values.name); // Thêm mới
    }
    setIsModalVisible(false);
  };

  const columns = [
    { 
      title: 'Tên Thẻ', 
      dataIndex: 'name',
      render: (name: string) => <Tag color="blue">{name}</Tag>
    },
    { 
      title: 'Số bài viết đang sử dụng', 
      dataIndex: 'usageCount',
      render: (count: number) => <strong>{count} bài viết</strong>
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button type="primary" ghost icon={<EditOutlined />} onClick={() => openModal(record.name)}>Sửa</Button>
          <Popconfirm 
            title="Bạn có chắc chắn muốn xóa?" 
            onConfirm={() => removeTag(record.name)}
          >
            <Button danger icon={<DeleteOutlined />}>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Card title="Quản lý thẻ (Tags)" style={{ margin: 24 }} extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>Thêm thẻ mới</Button>}>
      <Table 
        dataSource={tableData} 
        columns={columns} 
        rowKey="name" 
        pagination={{ pageSize: 10 }}
      />

      <Modal 
        title={editingTag ? 'Sửa tên thẻ' : 'Thêm thẻ mới'} 
        visible={isModalVisible} 
        onOk={handleOk} 
        onCancel={() => setIsModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item 
            name="name" 
            label="Tên thẻ" 
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ!' }]}
          >
            <Input placeholder="Nhập tên thẻ..." />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};
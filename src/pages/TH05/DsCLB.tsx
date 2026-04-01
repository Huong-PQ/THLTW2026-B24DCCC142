import React, { useState } from 'react';
import { 
  Table, Button, Space, Modal, Form, Input, 
  DatePicker, Switch, Tag, Avatar, Image, 
  Popconfirm, message, Typography 
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  TeamOutlined, SearchOutlined 
} from '@ant-design/icons';
import { useModel, history } from 'umi';
import dayjs from 'dayjs';

const { Title } = Typography;
export interface ClubItem {
  id: number;
  avatar: string;
  name: string;
  foundedAt: string;
  description: string;
  leader: string;
  isActive: boolean;
}

const DanhSachCLB: React.FC = () => {
  // lấy dữ liệu từ Model
  const { clubs = [], setClubs = () => {} } = useModel('clubs' as any) as {
    clubs: ClubItem[];
    setClubs: (data: ClubItem[]) => void;
  };

  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState('');

  //tìm kiếm thủ công 
  const filteredData = clubs.filter((item: ClubItem) => 
    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
    item.leader.toLowerCase().includes(searchText.toLowerCase())
  );

  //mở Modal (Thêm hoặc Sửa)
  const openModal = (record?: ClubItem) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        foundedAt: record.foundedAt ? dayjs(record.foundedAt) : null
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  // lưu dữ liệu
  const handleSave = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        foundedAt: values.foundedAt ? values.foundedAt.format('YYYY-MM-DD') : ''
      };

      if (editingId) {
        const newList = clubs.map((c: ClubItem) => 
          c.id === editingId ? { ...c, ...formattedValues } : c
        );
        setClubs(newList);
        message.success('Cập nhật thành công');
      } else {
        const newClub: ClubItem = {
          ...formattedValues,
          id: Date.now(),
        };
        setClubs([...clubs, newClub]);
        message.success('Thêm mới thành công');
      }
      setIsModalOpen(false);
    });
  };

  // cấu hình các cột của Table 
  const columns = [
    {
      title: 'Logo',
      dataIndex: 'avatar',
      render: (url: string) => <Avatar src={<Image src={url} />} size={45} />,
    },
    {
      title: 'Tên CLB',
      dataIndex: 'name',
      sorter: (a: ClubItem, b: ClubItem) => a.name.localeCompare(b.name),
    },
    {
      title: 'Ngày lập',
      dataIndex: 'foundedAt',
      sorter: (a: ClubItem, b: ClubItem) => dayjs(a.foundedAt).unix() - dayjs(b.foundedAt).unix(),
    },
    {
      title: 'Chủ nhiệm',
      dataIndex: 'leader',
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      render: (html: string) => (
        <div style={{ maxHeight: 40, overflow: 'hidden' }} dangerouslySetInnerHTML={{ __html: html }} />
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      render: (active: boolean) => (
        <Tag color={active ? 'green' : 'red'}>{active ? 'Hoạt động' : 'Tạm dừng'}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      render: (_: any, record: ClubItem) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => openModal(record)} />
          <Button icon={<TeamOutlined />} onClick={() => history.push(`/members?clubId=${record.id}`)} />
          <Popconfirm title="Xóa CLB này?" onConfirm={() => {
            setClubs(clubs.filter((c: ClubItem) => c.id !== record.id));
            message.success('Đã xóa');
          }}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff' }}>
      <Title level={4}>QUẢN LÝ DANH SÁCH CÂU LẠC BỘ</Title>
      
      <Space style={{ marginBottom: 20, justifyContent: 'space-between', width: '100%' }}>
        <Input 
          placeholder="Tìm tên CLB hoặc chủ nhiệm..." 
          prefix={<SearchOutlined />} 
          style={{ width: 300 }}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
          Thêm mới CLB
        </Button>
      </Space>

      <Table 
        columns={columns} 
        dataSource={filteredData} 
        rowKey="id" 
        bordered 
      />

      <Modal
        title={editingId ? "Cập nhật CLB" : "Tạo CLB mới"}
        visible={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên Câu lạc bộ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="avatar" label="Link ảnh đại diện">
            <Input />
          </Form.Item>
          <Form.Item name="leader" label="Họ tên Chủ nhiệm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Space size="large">
            <Form.Item name="foundedAt" label="Ngày thành lập">
              <DatePicker />
            </Form.Item>
            <Form.Item name="isActive" label="Hoạt động" valuePropName="checked" initialValue={true}>
              <Switch />
            </Form.Item>
          </Space>
          <Form.Item name="description" label="Giới thiệu (HTML)">
            <Input.TextArea rows={4} placeholder="<p>Mô tả CLB ở đây...</p>" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DanhSachCLB;
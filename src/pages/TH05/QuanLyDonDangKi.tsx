import React, { useState, useMemo } from 'react';
import { 
  Table, Button, Space, Modal, Input, Tag, message, 
  Drawer, Form, Select, Descriptions, Typography, List, Card,
  Row, Col
} from 'antd';
import { useModel } from 'umi';
import { 
  EditOutlined, EyeOutlined, DeleteOutlined, 
  CheckCircleOutlined, CloseCircleOutlined, PlusOutlined 
} from '@ant-design/icons';

const { TextArea } = Input;
const { Title, Text } = Typography;

interface HistoryLog {
  action: 'Approved' | 'Rejected';
  reason: string;
  time: string;
}

interface Application {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  clubId: string;
  address: string;
  skills: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  history: HistoryLog[];
}

interface Club {
  id: string;
  name: string;
}

const QuanLyHoSoDonDangKy: React.FC = () => {
  const clubModel = useModel('clubs' as any) as {
    apps: Application[];
    setApps: (apps: Application[]) => void;
    clubs: Club[];
    updateAppStatus: (ids: number[], status: string, reason: string) => void;
  };

  const { apps: applications, setApps, clubs, updateAppStatus } = clubModel;

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewingApp, setViewingApp] = useState<Application | null>(null);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form] = Form.useForm();

  const handleBatchApprove = () => {
    updateAppStatus(selectedRowKeys, 'Approved', 'Hồ sơ đạt yêu cầu hệ thống');
    message.success(`Đã phê duyệt ${selectedRowKeys.length} đơn đăng ký`);
    setSelectedRowKeys([]);
  };

  const handleBatchReject = () => {
    if (rejectReason.trim().length < 5) {
      return message.warning('Vui lòng nhập lý do từ chối chi tiết hơn (ít nhất 5 ký tự)');
    }
    updateAppStatus(selectedRowKeys, 'Rejected', rejectReason);
    message.success(`Đã từ chối ${selectedRowKeys.length} đơn đăng ký`);
    setRejectModalOpen(false);
    setRejectReason('');
    setSelectedRowKeys([]);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa vĩnh viễn đơn đăng ký này?',
      okText: 'Xóa',
      okType: 'danger',
      onOk: () => {
        setApps(applications.filter(app => app.id !== id));
        message.info('Đã xóa dữ liệu');
      }
    });
  };

  const handleSaveForm = (values: any) => {
    if (editingId) {
      const updatedList = applications.map(app => 
        app.id === editingId ? { ...app, ...values } : app
      );
      setApps(updatedList);
      message.success('Cập nhật thông tin thành công');
    } else {
      const newApp: Application = {
        ...values,
        id: Date.now(),
        status: 'Pending',
        history: []
      };
      setApps([...applications, newApp]);
      message.success('Thêm mới đơn đăng ký thành công');
    }
    setFormModalOpen(false);
  };

  const columns = [
    { 
      title: 'Họ và Tên', 
      dataIndex: 'fullName', 
      key: 'fullName',
      render: (text: string) => <Text strong>{text}</Text>
    },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Điện thoại', dataIndex: 'phone', key: 'phone' },
    {
      title: 'Câu Lạc Bộ',
      key: 'clubId',
      render: (_: any, record: Application) => {
        const club = clubs.find(c => c.id === record.clubId);
        return <Tag color="blue">{club?.name || 'N/A'}</Tag>;
      }
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      render: (status: string) => {
        const config = {
          Approved: { color: 'success', text: 'Đã duyệt' },
          Rejected: { color: 'error', text: 'Từ chối' },
          Pending: { color: 'warning', text: 'Chờ xử lý' },
        }[status as 'Approved' | 'Rejected' | 'Pending'];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: Application) => (
        <Space>
          <Button 
            type="text" 
            icon={<EyeOutlined />} 
            onClick={() => { setViewingApp(record); setDrawerOpen(true); }} 
          />
          <Button 
            type="text" 
            icon={<EditOutlined />} 
            onClick={() => {
              setEditingId(record.id);
              form.setFieldsValue(record);
              setFormModalOpen(true);
            }} 
          />
          <Button 
            type="text" 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => handleDelete(record.id)} 
          />
        </Space>
      )
    }
  ];

  return (
    <Card style={{ margin: 24, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
      <Title level={4} style={{ marginBottom: 24 }}>Quản lý Hồ sơ Đăng ký Gia nhập</Title>
      
      <Space style={{ marginBottom: 20 }}>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => { setEditingId(null); form.resetFields(); setFormModalOpen(true); }}
        >
          Tạo đơn mới
        </Button>

        {selectedRowKeys.length > 0 && (
          <Space>
            <Button 
              icon={<CheckCircleOutlined />} 
              style={{ color: '#52c41a', borderColor: '#52c41a' }}
              onClick={handleBatchApprove}
            >
              Duyệt nhanh ({selectedRowKeys.length})
            </Button>
            <Button 
              danger 
              icon={<CloseCircleOutlined />} 
              onClick={() => setRejectModalOpen(true)}
            >
              Từ chối ({selectedRowKeys.length})
            </Button>
          </Space>
        )}
      </Space>

      <Table
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys as number[])
        }}
        columns={columns}
        dataSource={applications}
        rowKey="id"
        pagination={{ pageSize: 8 }}
      />

      <Modal
        title="Lý do từ chối hồ sơ"
        visible={rejectModalOpen}
        onOk={handleBatchReject}
        onCancel={() => { setRejectModalOpen(false); setRejectReason(''); }}
        okText="Xác nhận từ chối"
        okButtonProps={{ danger: true }}
      >
        <TextArea
          placeholder="Nhập lý do cụ thể gửi đến ứng viên..."
          rows={4}
          value={rejectReason}
          onChange={e => setRejectReason(e.target.value)}
        />
      </Modal>

      <Modal
        title={editingId ? "Cập nhật thông tin hồ sơ" : "Thêm đơn đăng ký mới"}
        visible={formModalOpen}
        onOk={() => form.submit()}
        onCancel={() => setFormModalOpen(false)}
        width={700}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSaveForm}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="fullName" label="Họ và tên" rules={[{ required: true, message: 'Không được để trống' }]}><Input /></Form.Item>
              <Form.Item name="email" label="Email" rules={[{ type: 'email' }]}><Input /></Form.Item>
              <Form.Item name="gender" label="Giới tính">
                <Select placeholder="Chọn giới tính">
                  <Select.Option value="Nam">Nam</Select.Option>
                  <Select.Option value="Nữ">Nữ</Select.Option>
                  <Select.Option value="Khác">Khác</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="clubId" label="Câu lạc bộ mục tiêu" rules={[{ required: true } ]}>
                <Select placeholder="Chọn CLB">
                  {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
                </Select>
              </Form.Item>
              <Form.Item name="phone" label="Số điện thoại"><Input /></Form.Item>
              <Form.Item name="address" label="Địa chỉ cư trú"><Input /></Form.Item>
            </Col>
          </Row>
          <Form.Item name="skills" label="Kỹ năng & Năng khiếu"><TextArea rows={2} /></Form.Item>
          <Form.Item name="reason" label="Lý do muốn gia nhập"><TextArea rows={3} /></Form.Item>
        </Form>
      </Modal>

      <Drawer
        title="Chi tiết hồ sơ ứng viên"
        width={600}
        onClose={() => setDrawerOpen(false)}
        visible={drawerOpen}
      >
        {viewingApp && (
          <>
            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="Họ tên">{viewingApp.fullName}</Descriptions.Item>
              <Descriptions.Item label="CLB Đăng ký">
                <Tag color="blue">{clubs.find(c => c.id === viewingApp.clubId)?.name}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Liên hệ">{viewingApp.email} | {viewingApp.phone}</Descriptions.Item>
              <Descriptions.Item label="Kỹ năng">{viewingApp.skills}</Descriptions.Item>
              <Descriptions.Item label="Lý do">{viewingApp.reason}</Descriptions.Item>
            </Descriptions>

            <Title level={5} style={{ marginTop: 32, marginBottom: 16 }}>Lịch sử phê duyệt</Title>
            <List
              itemLayout="horizontal"
              dataSource={viewingApp.history || []}
              locale={{ emptyText: 'Chưa có lịch sử thao tác' }}
              renderItem={(log) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <Tag color={log.action === 'Approved' ? 'success' : 'error'}>
                        {log.action === 'Approved' ? 'PHÊ DUYỆT' : 'TỪ CHỐI'}
                      </Tag>
                    }
                    description={
                      <Space direction="vertical" size={0}>
                        <Text strong>Lý do: {log.reason}</Text>
                        <Text type="secondary" style={{ fontSize: '12px' }}>Thời gian: {log.time}</Text>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          </>
        )}
      </Drawer>
    </Card>
  );
};

export default QuanLyHoSoDonDangKy;
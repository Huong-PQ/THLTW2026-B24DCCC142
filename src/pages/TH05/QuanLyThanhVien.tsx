import React, { useState, useEffect, useMemo } from 'react';
import { Table, Button, Modal, Select, Tag, message, Space, Tabs, Typography, Card } from 'antd';
import { useModel, useLocation } from 'umi';
import { SwapOutlined, TeamOutlined, InfoCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface MemberRecord {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  clubId: string | number;
  status: 'Pending' | 'Approved' | 'Rejected';
  history?: any[];
  note?: string;
}

interface ClubRecord {
  id: string | number;
  name: string;
}

const QuanLyThanhVienCLB: React.FC = () => {
  // lấy dữ liệu từ Model
  const clubModel = useModel('clubs' as any) as {
    apps: MemberRecord[];
    setApps: (data: MemberRecord[]) => void;
    clubs: ClubRecord[];
  };

  const { apps = [], setApps, clubs = [] } = clubModel;
  const location = useLocation() as any;
  const urlClubId = location.query?.clubId ? String(location.query.clubId) : null;

  // quản lý State
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
  const [targetClubId, setTargetClubId] = useState<string | number | null>(null);
  const [activeTabKey, setActiveTabKey] = useState<string>('');

  useEffect(() => {
    if (urlClubId) {
      setActiveTabKey(urlClubId);
    } else if (clubs.length > 0 && activeTabKey === '') {
      setActiveTabKey(String(clubs[0].id));
    }
  }, [clubs, urlClubId]);

  const approvedMembers = useMemo(() => {
    return apps.filter((m: MemberRecord) => m.status === 'Approved');
  }, [apps]);

  //hàm luân chuyển CLB
  const handleMoveMembers = () => {
    if (!targetClubId) return message.warning('Vui lòng chọn Câu lạc bộ mới');

    const targetClubName = clubs.find(c => String(c.id) === String(targetClubId))?.name;
    const updatedApps = apps.map((item: MemberRecord) => {
      if (selectedRowKeys.includes(item.id)) {
        const newHistory = [...(item.history || [])];
        newHistory.push({
          action: 'Luân chuyển CLB',
          time: new Date().toLocaleString('vi-VN'),
          reason: `Admin chuyển sang CLB: ${targetClubName}`
        });
        return { ...item, clubId: targetClubId, history: newHistory };
      }
      return item;
    });

    setApps(updatedApps);
    message.success(`Đã chuyển thành công ${selectedRowKeys.length} thành viên.`);
    setIsMoveModalOpen(false);
    setSelectedRowKeys([]);
    setTargetClubId(null);
  };

  const columns = [
    {
      title: 'Họ và tên',
      dataIndex: 'fullName',
      render: (text: string) => <Text strong><TeamOutlined /> {text}</Text>,
    },
    { title: 'Email', dataIndex: 'email' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender' },
    { title: 'Trạng thái', render: () => <Tag color="green">THÀNH VIÊN</Tag> },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f7fa', minHeight: '100vh' }}>
      <Card bordered={false} style={{ borderRadius: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <Title level={3}>Quản lý Thành viên Câu lạc bộ</Title>
          <Button 
            type="primary"
            icon={<SwapOutlined />} 
            disabled={selectedRowKeys.length === 0}
            onClick={() => setIsMoveModalOpen(true)}
          >
            Chuyển CLB ({selectedRowKeys.length})
          </Button>
        </div>

        <Tabs 
          activeKey={activeTabKey} 
          onChange={(key) => { setActiveTabKey(key); setSelectedRowKeys([]); }} 
          type="card"
        >
          {clubs.map((club) => {
            const clubMembers = approvedMembers.filter((m) => String(m.clubId) === String(club.id));
            return (
              <Tabs.TabPane 
                tab={`${club.name} (${clubMembers.length})`} 
                key={String(club.id)}
              >
                <Table 
                  rowSelection={{
                    selectedRowKeys,
                    onChange: (keys) => setSelectedRowKeys(keys as number[]),
                  }}
                  columns={columns} 
                  dataSource={clubMembers} 
                  rowKey="id"
                  pagination={{ pageSize: 8 }}
                  bordered
                />
              </Tabs.TabPane>
            );
          })}
        </Tabs>
      </Card>

      <Modal 
        title="Luân chuyển thành viên" 
        visible={isMoveModalOpen} 
        onOk={handleMoveMembers} 
        onCancel={() => setIsMoveModalOpen(false)}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        <p><InfoCircleOutlined /> Bạn muốn chuyển <b>{selectedRowKeys.length}</b> thành viên sang:</p>
        <Select 
          style={{ width: '100%' }} 
          placeholder="Chọn CLB đích"
          onChange={(val) => setTargetClubId(val)}
        >
          {clubs.map((c) => (
            <Select.Option 
              key={c.id} 
              value={c.id} 
              disabled={String(c.id) === activeTabKey}
            >
              {c.name}
            </Select.Option>
          ))}
        </Select>
      </Modal>
    </div>
  );
};

export default QuanLyThanhVienCLB;
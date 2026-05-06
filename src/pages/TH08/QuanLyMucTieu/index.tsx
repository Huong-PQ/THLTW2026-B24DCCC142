import React, { useState } from 'react';
import { Card, Row, Col, Progress, Segmented, Button, Space, InputNumber, Popconfirm, Tag, message } from 'antd';
import { PlusOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import GoalDrawer from './components/GoalDrawer';

const QuanLyMucTieu: React.FC = () => {
  const [goals, setGoals] = useState([
    { id: 1, name: 'Giảm mỡ bụng', type: 'Giảm cân', currentValue: 2, targetValue: 5, deadline: '2023-12-31', status: 'Đang thực hiện' },
    { id: 2, name: 'Chạy Marathon 10km', type: 'Cải thiện sức bền', currentValue: 10, targetValue: 10, deadline: '2023-11-15', status: 'Đã đạt' },
  ]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('Tất cả');

  const updateCurrentValue = (id: number, value: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === id) {
        const newStatus = value >= goal.targetValue ? 'Đã đạt' : goal.status;
        return { ...goal, currentValue: value, status: newStatus };
      }
      return goal;
    }));
    message.success('Cập nhật tiến độ thành công!');
  };

  const filteredGoals = filterStatus === 'Tất cả' ? goals : goals.filter(g => g.status === filterStatus);

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <Segmented 
          options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']} 
          value={filterStatus}
          onChange={(val) => setFilterStatus(val as string)}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsDrawerOpen(true)}>
          Thêm mục tiêu
        </Button>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredGoals.map((goal) => {
          const percent = Math.round((goal.currentValue / goal.targetValue) * 100);
          return (
            <Col xs={24} md={12} lg={8} key={goal.id}>
              <Card 
                title={goal.name} 
                extra={<Tag color="blue">{goal.type}</Tag>}
                actions={[
                  <Popconfirm title="Xóa mục tiêu này?" onConfirm={() => setGoals(goals.filter(g => g.id !== goal.id))}>
                    <Button type="text" danger icon={<DeleteOutlined />}>Xóa</Button>
                  </Popconfirm>
                ]}
              >
                <div style={{ marginBottom: 16 }}>
                  <strong>Tiến độ: </strong>
                  <InputNumber 
                    min={0} 
                    max={goal.targetValue} 
                    value={goal.currentValue} 
                    onChange={(val) => updateCurrentValue(goal.id, val || 0)}
                  /> / {goal.targetValue}
                </div>
                <Progress percent={percent} status={percent >= 100 ? 'success' : 'active'} />
                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
                  <small>Deadline: {goal.deadline}</small>
                  <Tag color={goal.status === 'Đã đạt' ? 'success' : goal.status === 'Đang thực hiện' ? 'processing' : 'default'}>
                    {goal.status}
                  </Tag>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <GoalDrawer 
        visible={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onFinish={(values) => {
          setGoals([{ id: Date.now(), ...values }, ...goals]);
          setIsDrawerOpen(false);
          message.success('Thêm mục tiêu thành công!');
        }} 
      />
    </div>
  );
};

export default QuanLyMucTieu;
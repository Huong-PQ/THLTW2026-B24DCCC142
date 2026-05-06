import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const Dashboard = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  // Đọc trực tiếp từ localStorage cho nhanh, hoặc dùng model
  useEffect(() => {
    const localData = localStorage.getItem('my_tasks');
    if (localData) {
      setTasks(JSON.parse(localData));
    }
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Hoàn thành').length;
  
  // Quá hạn: Deadline nhỏ hơn hôm nay và chưa hoàn thành
  const overdueTasks = tasks.filter(t => {
    if (t.status === 'Hoàn thành') return false;
    return dayjs(t.deadline).isBefore(dayjs(), 'day');
  }).length;

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 24 }}>Tổng quan công việc</h2>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Tổng số Task" 
              value={totalTasks} 
              prefix={<UnorderedListOutlined style={{ color: '#1890ff' }} />} 
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Task đã hoàn thành" 
              value={completedTasks} 
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />} 
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic 
              title="Task quá hạn" 
              value={overdueTasks} 
              valueStyle={{ color: '#cf1322' }}
              prefix={<ClockCircleOutlined />} 
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
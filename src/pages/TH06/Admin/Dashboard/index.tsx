import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Typography, Progress, List, Space } from 'antd';
import { request } from 'umi';
import { ArrowUpOutlined, MoneyCollectOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    // Gọi API từ file mock 
    request('/api/admin/statistics').then((data) => {
      setStats(data);
    });
  }, []);

  if (!stats) return null;

  // Tính tổng ngân sách để làm % cho biểu đồ thanh
  const totalBudget = stats.budgetBreakdown.reduce((sum: number, item: any) => sum + item.amount, 0);
  
  // Tìm số lượt chọn cao nhất để làm mốc 100% cho biểu đồ cột ngang
  const maxDestinationCount = Math.max(...stats.popularDestinations.map((d: any) => d.count));

  // Hàm format tiền tệ
  const formatMoney = (val: number) => `${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
      <Title level={3} style={{ marginBottom: 24 }}>Thống kê tổng quan</Title>
      
      {/* Các thẻ số liệu tổng */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={8}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic
              title="Tổng lượt lịch trình được tạo"
              value={stats.totalTripsCreated}
              prefix={<EnvironmentOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic
              title="Tổng doanh thu (VND)"
              value={stats.totalRevenue}
              prefix={<MoneyCollectOutlined />}
              valueStyle={{ color: '#cf1322' }}
              formatter={(val) => formatMoney(Number(val))}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card bordered={false} style={{ borderRadius: 8 }}>
            <Statistic
              title="Tăng trưởng so với tháng trước"
              value={11.28}
              precision={2}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      {/* Biểu đồ "Tự chế" bằng Progress của Ant Design */}
      <Row gutter={[24, 24]}>
        
        {/* Biểu đồ phân bổ ngân sách */}
        <Col xs={24} md={12}>
          <Card title="Dòng tiền theo hạng mục" bordered={false} style={{ borderRadius: 8, height: '100%' }}>
            <List
              dataSource={stats.budgetBreakdown}
              renderItem={(item: any, index) => {
                const percent = Math.round((item.amount / totalBudget) * 100);
                // Đổi màu cho từng dòng cho sinh động
                const strokeColor = index === 0 ? '#1890ff' : index === 1 ? '#52c41a' : '#faad14';
                
                return (
                  <List.Item>
                    <div style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <Text strong>{item.category}</Text>
                        <Text>{formatMoney(item.amount)} đ</Text>
                      </div>
                      <Progress percent={percent} strokeColor={strokeColor} />
                    </div>
                  </List.Item>
                );
              }}
            />
          </Card>
        </Col>

        {/* Biểu đồ top địa điểm (Cột ngang) */}
        <Col xs={24} md={12}>
          <Card title="Top địa điểm phổ biến nhất" bordered={false} style={{ borderRadius: 8, height: '100%' }}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              {stats.popularDestinations.map((item: any) => {
                const percent = Math.round((item.count / maxDestinationCount) * 100);
                return (
                  <div key={item.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text>{item.name}</Text>
                      <Text strong>{item.count} lượt</Text>
                    </div>
                    {/* Format biến nó thành thanh bar không có đuôi % */}
                    <Progress 
                      percent={percent} 
                      showInfo={false} 
                      strokeColor={{
                        '0%': '#108ee9',
                        '100%': '#87d068',
                      }}
                    />
                  </div>
                );
              })}
            </Space>
          </Card>
        </Col>

      </Row>
    </div>
  );
};

export default Dashboard;
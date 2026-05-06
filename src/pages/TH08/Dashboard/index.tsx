import React from 'react';
import { Card, Row, Col, Statistic, Timeline, Typography, Space } from 'antd';
import { FireOutlined, CalendarOutlined, TrophyOutlined, SyncOutlined } from '@ant-design/icons';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  // Dữ liệu mock cho Timeline
  const recentWorkouts = [
    { date: '2023-10-25', title: 'Chạy bộ 5km', status: 'Hoàn thành' },
    { date: '2023-10-24', title: 'Yoga cơ bản', status: 'Hoàn thành' },
    { date: '2023-10-22', title: 'Tập tạ (Upper body)', status: 'Bỏ lỡ' },
    { date: '2023-10-20', title: 'HIIT Đốt mỡ', status: 'Hoàn thành' },
    { date: '2023-10-18', title: 'Đạp xe trong nhà', status: 'Hoàn thành' },
  ];

  return (
    <div style={{ padding: 24, background: '#f5f5f5', minHeight: '100vh' }}>
      <Title level={2}>Trang chủ Thống kê</Title>

      {/* Dòng 1: 4 Thẻ chỉ số nhanh */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false}>
            <Statistic
              title="Tổng buổi tập (Tháng)"
              value={15}
              prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
              suffix="buổi"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false}>
            <Statistic
              title="Tổng calo đã đốt"
              value={4500}
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
              suffix="kcal"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false}>
            <Statistic
              title="Streak liên tiếp"
              value={4}
              prefix={<SyncOutlined style={{ color: '#52c41a' }} />}
              suffix="ngày"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false}>
            <Statistic
              title="Mục tiêu hoàn thành"
              value={85}
              prefix={<TrophyOutlined style={{ color: '#faad14' }} />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      {/* Dòng 2: Biểu đồ (Placeholder) */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={12}>
          <Card title="Số buổi tập theo tuần" bordered={false} style={{ minHeight: 300 }}>
            {/* Tương lai sẽ import <WorkoutChart /> vào đây */}
            <div style={{ textAlign: 'center', color: '#999', paddingTop: 80 }}>
              [Khu vực hiển thị Biểu đồ cột]
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Thay đổi cân nặng" bordered={false} style={{ minHeight: 300 }}>
             {/* Tương lai sẽ import <WeightChart /> vào đây */}
            <div style={{ textAlign: 'center', color: '#999', paddingTop: 80 }}>
              [Khu vực hiển thị Biểu đồ đường]
            </div>
          </Card>
        </Col>
      </Row>

      {/* Dòng 3: Timeline */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="5 buổi tập gần nhất" bordered={false}>
            <Timeline>
              {recentWorkouts.map((item, index) => (
                <Timeline.Item 
                  key={index} 
                  color={item.status === 'Hoàn thành' ? 'green' : 'red'}
                >
                  <Space>
                    <strong>{item.date}</strong>
                    <span>- {item.title}</span>
                    <span style={{ color: item.status === 'Hoàn thành' ? '#52c41a' : '#ff4d4f' }}>
                      ({item.status})
                    </span>
                  </Space>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
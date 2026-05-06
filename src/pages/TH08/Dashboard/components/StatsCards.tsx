import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { FireOutlined, CalendarOutlined, TrophyOutlined, SyncOutlined } from '@ant-design/icons';

const StatCards: React.FC = () => {
  const stats = [
    { title: 'Buổi tập (Tháng)', value: 12, suffix: 'buổi', icon: <CalendarOutlined />, color: '#1890ff' },
    { title: 'Calo đã đốt', value: 3200, suffix: 'kcal', icon: <FireOutlined />, color: '#ff4d4f' },
    { title: 'Streak hiện tại', value: 5, suffix: 'ngày', icon: <SyncOutlined />, color: '#52c41a' },
    { title: 'Mục tiêu tuần', value: 80, suffix: '%', icon: <TrophyOutlined />, color: '#faad14' },
  ];

  return (
    <Row gutter={[16, 16]}>
      {stats.map((item, idx) => (
        <Col xs={24} sm={12} md={6} key={idx}>
          <Card bordered={false} hoverable>
            <Statistic
              title={item.title}
              value={item.value}
              precision={0}
              valueStyle={{ color: item.color }}
              prefix={React.cloneElement(item.icon as React.ReactElement, { style: { marginRight: 8 } })}
              suffix={item.suffix}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default StatCards;
import React from 'react';
import { Timeline, Tag, Typography } from 'antd';

const { Text } = Typography;

const RecentTimeline: React.FC = () => {
  const activities = [
    { id: 1, time: '10:00 25/10', action: 'Chạy bộ buổi sáng', type: 'Cardio', status: 'Success' },
    { id: 2, time: '17:30 24/10', action: 'Đẩy ngực & Tay sau', type: 'Strength', status: 'Success' },
    { id: 3, time: '06:00 23/10', action: 'Yoga phục hồi', type: 'Yoga', status: 'Success' },
    { id: 4, time: '18:00 22/10', action: 'Bơi lội', type: 'Cardio', status: 'Missed' },
    { id: 5, time: '17:00 21/10', action: 'Tập bụng HIIT', type: 'HIIT', status: 'Success' },
  ];

  return (
    <Timeline mode="left" style={{ marginTop: 20 }}>
      {activities.map((item) => (
        <Timeline.Item 
          key={item.id} 
          color={item.status === 'Success' ? 'green' : 'red'}
          label={item.time}
        >
          <Text strong>{item.action}</Text> <br />
          <Tag color="blue">{item.type}</Tag>
          {item.status === 'Missed' && <Tag color="error">Bỏ lỡ</Tag>}
        </Timeline.Item>
      ))}
    </Timeline>
  );
};

export default RecentTimeline;
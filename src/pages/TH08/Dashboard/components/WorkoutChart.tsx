import React from 'react';
import { Column } from '@ant-design/plots';

const WorkoutChart: React.FC = () => {
  const data = [
    { week: 'Tuần 1', workouts: 3 },
    { week: 'Tuần 2', workouts: 5 },
    { week: 'Tuần 3', workouts: 4 },
    { week: 'Tuần 4', workouts: 6 },
  ];

  const config = {
    data,
    xField: 'week',
    yField: 'workouts',
    label: {
      position: 'middle',
      style: { fill: '#FFFFFF', opacity: 0.6 },
    },
    columnStyle: { radius: [4, 4, 0, 0] },
    color: '#1890ff',
  };

  return <Column {...config} height={250} />;
};

export default WorkoutChart;
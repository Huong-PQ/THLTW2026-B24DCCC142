import React from 'react';
import { Line } from '@ant-design/plots';

const WeightChart: React.FC = () => {
  const data = [
    { date: '2023-10-01', weight: 70 },
    { date: '2023-10-08', weight: 69.5 },
    { date: '2023-10-15', weight: 69.2 },
    { date: '2023-10-22', weight: 68.8 },
    { date: '2023-10-29', weight: 68.5 },
  ];

  const config = {
    data,
    padding: 'auto',
    xField: 'date',
    yField: 'weight',
    smooth: true,
    point: { size: 5, shape: 'diamond' },
    color: '#ff7a45',
    yAxis: { min: 60 },
  };

  return <Line {...config} height={250} />;
};

export default WeightChart;
import React from 'react';
import { Card, Progress, Alert, Statistic, Row, Col, Typography, InputNumber, Space, List } from 'antd';
import { useModel } from 'umi';

const { Title, Text } = Typography;

const Budget = () => {
  const { plannedDestinations, budgetLimit, setBudgetLimit } = useModel('trip');

  // Tính tổng từng hạng mục từ lịch trình đã chọn
  const foodCost = plannedDestinations.reduce((acc: number, curr: any) => acc + (curr.costs?.food || 0), 0);
  const lodgingCost = plannedDestinations.reduce((acc: number, curr: any) => acc + (curr.costs?.lodging || 0), 0);
  const transportCost = plannedDestinations.reduce((acc: number, curr: any) => acc + (curr.costs?.transport || 0), 0);
  
  const totalCost = foodCost + lodgingCost + transportCost;
  const percentUsed = Math.round((totalCost / budgetLimit) * 100) || 0;
  const isOverBudget = totalCost > budgetLimit;

  // Data cho biểu đồ phân bổ
  const breakdownData = [
    { category: 'Ăn uống', amount: foodCost, color: '#ff7a45' },
    { category: 'Lưu trú', amount: lodgingCost, color: '#36cfc9' },
    { category: 'Di chuyển', amount: transportCost, color: '#ffc53d' },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Quản lý ngân sách</Title>
      
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card>
          <Space>
            <Text strong>Ngân sách dự kiến (VND):</Text>
            <InputNumber 
              value={budgetLimit} 
              onChange={(val) => setBudgetLimit(val || 0)} 
              step={500000}
              style={{ width: 200 }}
              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            />
          </Space>
        </Card>

        {isOverBudget && (
          <Alert message="Cảnh báo vượt ngân sách!" description="Lịch trình của bạn đang tốn kém hơn ngân sách dự kiến." type="error" showIcon />
        )}

        <Row gutter={[24, 24]}>
          {/* Cột 1: Biểu đồ tổng quan */}
          <Col xs={24} md={12} lg={8} style={{ textAlign: 'center' }}>
            <Card style={{ height: '100%' }}>
              <Progress type="dashboard" percent={percentUsed} status={isOverBudget ? 'exception' : 'normal'} width={180} />
              <div style={{ marginTop: 16 }}>
                <Statistic title="Còn lại (VND)" value={budgetLimit - totalCost} valueStyle={{ color: isOverBudget ? '#cf1322' : '#3f8600' }} />
              </div>
            </Card>
          </Col>

          {/* Cột 2: Biểu đồ phân bổ hạng mục */}
          <Col xs={24} md={12} lg={16}>
            <Card title="Biểu đồ phân bổ chi phí" style={{ height: '100%' }}>
              {totalCost === 0 ? <Text type="secondary">Chưa có dữ liệu chi phí.</Text> : (
                <List
                  dataSource={breakdownData}
                  renderItem={(item) => {
                    const percent = Math.round((item.amount / totalCost) * 100) || 0;
                    return (
                      <List.Item>
                        <div style={{ width: '100%' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                            <Text strong>{item.category} ({percent}%)</Text>
                            <Text>{item.amount.toLocaleString('vi-VN')} đ</Text>
                          </div>
                          <Progress percent={percent} strokeColor={item.color} showInfo={false} />
                        </div>
                      </List.Item>
                    );
                  }}
                />
              )}
            </Card>
          </Col>
        </Row>
      </Space>
    </div>
  );
};

export default Budget;
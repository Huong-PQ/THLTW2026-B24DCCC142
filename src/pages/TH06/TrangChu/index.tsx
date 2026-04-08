import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Select, Rate, Typography, Space, Tag, Divider } from 'antd';
import { request } from 'umi';
import { EnvironmentOutlined } from '@ant-design/icons';
const { Title, Text } = Typography;
const { Option } = Select;

const TrangChu = () => {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('default');

  useEffect(() => {
    request('/api/destinations').then(setDestinations);
  }, []);

  // Logic Lọc (Filter)
  let processedData = filterType === 'all' 
    ? [...destinations] 
    : destinations.filter(d => d.type === filterType);

  // Logic Sắp xếp (Sort)
  if (sortBy === 'priceAsc') {
    processedData.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceDesc') {
    processedData.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    processedData.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Khám phá điểm đến tuyệt vời</Title>
      
      {/* Thanh công cụ Filter & Sort */}
      <Card style={{ marginBottom: 24 }} bodyStyle={{ padding: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12}>
            <Space>
              <Text strong>Lọc theo hình thức:</Text>
              <Select value={filterType} style={{ width: 150 }} onChange={setFilterType}>
                <Option value="all">Tất cả</Option>
                <Option value="biển">Du lịch Biển</Option>
                <Option value="núi">Du lịch Núi</Option>
                <Option value="thành phố">Thành phố</Option>
              </Select>
            </Space>
          </Col>
          <Col xs={24} sm={12} style={{ textAlign: 'right' }}>
            <Space>
              <Text strong>Sắp xếp theo:</Text>
              <Select value={sortBy} style={{ width: 180 }} onChange={setSortBy}>
                <Option value="default">Mặc định</Option>
                <Option value="priceAsc">Giá: Thấp đến Cao</Option>
                <Option value="priceDesc">Giá: Cao đến Thấp</Option>
                <Option value="rating">Đánh giá cao nhất</Option>
              </Select>
            </Space>
          </Col>
        </Row>
      </Card>

      <Divider />

      {/* Lưới hiển thị Card Responsive */}
      <Row gutter={[24, 24]}>
        {processedData.length > 0 ? (
          processedData.map((item) => (
            <Col xs={24} sm={12} md={8} lg={8} key={item.id}>
              <Card
                hoverable
                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                cover={<img alt={item.name} src={item.imageUrl} style={{ height: 220, objectFit: 'cover' }} />}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Title level={4} style={{ margin: 0 }}>{item.name}</Title>
                    <Tag color={item.type === 'biển' ? 'blue' : item.type === 'núi' ? 'green' : 'orange'}>
                      {item.type.toUpperCase()}
                    </Tag>
                  </div>
                  
                  <Text type="secondary" style={{ display: 'block', margin: '8px 0' }}>
                    <EnvironmentOutlined /> {item.location}
                  </Text>
                  
                  <Text type="secondary" ellipsis={{ tooltip: item.description }}>
                    {item.description}
                  </Text>
                </div>

                <Divider style={{ margin: '16px 0' }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Space>
                    <Rate disabled defaultValue={item.rating} allowHalf style={{ fontSize: 14, color: '#fadb14' }} />
                    <Text strong>{item.rating}</Text>
                  </Space>
                  <Text strong style={{ color: '#cf1322', fontSize: 16 }}>
                    {item.price.toLocaleString('vi-VN')} đ
                  </Text>
                </div>
              </Card>
            </Col>
          ))
        ) : (
          <Col span={24} style={{ textAlign: 'center', padding: 50 }}>
            <Text type="secondary">Không tìm thấy địa điểm phù hợp với bộ lọc.</Text>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default TrangChu;
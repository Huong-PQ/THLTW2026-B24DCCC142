import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Timeline, Button, Typography, message, List, Space, Tag} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { request, useModel } from 'umi';

const { Title, Text } = Typography;

const Planner = () => {
  const [availableDestinations, setAvailableDestinations] = useState<any[]>([]);
  // Lấy state từ global model
  const { plannedDestinations, addDestination, removeDestination } = useModel('trip');

  useEffect(() => {
    request('/api/destinations').then(setAvailableDestinations);
  }, []);

  const handleAdd = (item: any) => {
    addDestination(item);
    message.success(`Đã thêm ${item.name} vào lịch trình!`);
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Lên kế hoạch di chuyển</Title>
      <Row gutter={[24, 24]}>
        {/* Cột 1: Danh sách điểm đến có sẵn */}
        <Col xs={24} md={12}>
          <Card title="Chọn điểm đến">
            <List
              itemLayout="horizontal"
              dataSource={availableDestinations}
              renderItem={(item) => (
                <List.Item
                  actions={[<Button type="primary" icon={<PlusOutlined />} onClick={() => handleAdd(item)}>Thêm</Button>]}
                >
                  <List.Item.Meta
                    title={item.name}
                    description={`Phí: ${item.price.toLocaleString('vi-VN')} VND`}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Cột 2: Timeline lịch trình đã chọn */}
        {/* Cột 2: Timeline lịch trình đã chọn */}
        <Col xs={24} md={12}>
          <Card title="Lịch trình của bạn" style={{ background: '#f0f2f5', height: '100%' }}>
            {plannedDestinations.length === 0 ? (
              <Text type="secondary">Chưa có điểm đến nào. Hãy thêm từ danh sách bên cạnh!</Text>
            ) : (
              <>
                <div style={{ marginBottom: 24, padding: 12, background: '#fff', borderRadius: 8 }}>
                  <Text strong>Tổng thời gian di chuyển dự kiến: </Text>
                  <Text style={{ color: '#1890ff' }}>
                    {/* Cứ 2 điểm là 1 chặng, giả sử 1 chặng tốn 2.5 giờ */}
                    {plannedDestinations.length > 1 ? (plannedDestinations.length - 1) * 2.5 : 0} giờ
                  </Text>
                </div>

                <Timeline>
                  {plannedDestinations.map((item: any, index: number) => (
                    <Timeline.Item key={`${item.id}-${index}`} color="green">
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Text strong>{item.name}</Text>
                          <Button danger size="small" type="text" icon={<DeleteOutlined />} onClick={() => removeDestination(item.id)} />
                        </div>
                        <Text type="secondary">{item.price.toLocaleString('vi-VN')} VND</Text>
                        
                        {/* Hiển thị thời gian di chuyển tới điểm tiếp theo (nếu không phải điểm cuối) */}
                        {index < plannedDestinations.length - 1 && (
                          <Tag style={{ marginTop: 8 }} color="cyan">
                            Di chuyển tới điểm tiếp theo: ~2.5 giờ
                          </Tag>
                        )}
                      </Space>
                    </Timeline.Item>
                  ))}
                </Timeline>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Planner;
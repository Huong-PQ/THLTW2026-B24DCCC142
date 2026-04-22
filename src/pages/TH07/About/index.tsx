import React from 'react';
import { Card, Avatar, Typography, Tag, Space, Divider, Row, Col } from 'antd';
import { GithubOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

export default () => {
  return (
    <Row justify="center" style={{ padding: '40px 20px', minHeight: '80vh' }}>
      <Col xs={24} sm={20} md={16} lg={12}>
        <Card style={{ textAlign: 'center', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Avatar size={120} src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png" />
          <Title level={3} style={{ marginTop: 16 }}>Phan Quỳnh Hương</Title>
          <Text type="secondary">Web Developer | Sinh viên IT đam mê học hỏi</Text>
          
          <Divider />
          
          <Paragraph style={{ textAlign: 'justify' }}>
            Xin chào! Mình là Hương, một người luôn mong muốn phát triển bản thân từng ngày qua từng dòng code. 
            Mục tiêu của mình là xây dựng những ứng dụng web có hiệu năng cao và mang lại trải nghiệm tuyệt vời cho người dùng.
          </Paragraph>
          
          <Divider orientation="left">Kỹ năng chuyên môn</Divider>
          <Space wrap>
            <Tag color="blue">ReactJS</Tag>
            <Tag color="cyan">UmiJS</Tag>
            <Tag color="blue">TypeScript</Tag>
            <Tag color="geekblue">Ant Design</Tag>
            <Tag color="purple">NodeJS</Tag>
          </Space>
          
          <Divider orientation="left">Kết nối với mình</Divider>
          <Space size="large">
            <a href="#"><GithubOutlined style={{ fontSize: 24, color: '#333' }} /></a>
            <a href="#"><LinkedinOutlined style={{ fontSize: 24, color: '#0077b5' }} /></a>
            <a href="#"><MailOutlined style={{ fontSize: 24, color: '#ea4335' }} /></a>
          </Space>
        </Card>
      </Col>
    </Row>
  );
};
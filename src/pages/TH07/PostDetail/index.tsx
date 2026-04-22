import React, { useEffect } from 'react';
import { useParams, useModel, history } from 'umi';
import { Typography, Tag, Space, Divider, Button, List, Card } from 'antd';
import { CalendarOutlined, EyeOutlined, UserOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

export default () => {
  const { slug } = useParams<{ slug: string }>();
  const { currentPost, relatedPosts, fetchPostDetail } = useModel('blog');

  useEffect(() => {
    if (slug) fetchPostDetail(slug);
  }, [slug]);

  if (!currentPost) return <div style={{ padding: 50, textAlign: 'center' }}>Đang tải nội dung...</div>;

  return (
    <div style={{ padding: '24px', maxWidth: 1000, margin: '0 auto', background: '#fff' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/blog/home')} style={{ marginBottom: 20 }}>
        Quay lại danh sách
      </Button>
      
      <Title>{currentPost.title}</Title>
      
      <Space split={<Divider type="vertical" />} style={{ marginBottom: 20 }}>
        <Text type="secondary"><UserOutlined /> {currentPost.author}</Text>
        <Text type="secondary"><CalendarOutlined /> {currentPost.createdAt}</Text>
        <Text type="secondary"><EyeOutlined /> {currentPost.views} lượt xem</Text>
      </Space>

      <div style={{ marginBottom: 20 }}>
        {currentPost.tags?.map((tag: string) => <Tag color="blue" key={tag}>{tag}</Tag>)}
      </div>

      <Divider />
      
      {/* KHÔNG DÙNG MARKDOWN, CHỈ DÙNG CSS MẶC ĐỊNH */}
      <div style={{ fontSize: '16px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
        {currentPost.content}
      </div>

      <Divider />

      <Title level={4}>Bài viết liên quan</Title>
      <List
        grid={{ gutter: 16, xs: 1, sm: 2, md: 3 }}
        dataSource={relatedPosts}
        renderItem={item => (
          <List.Item>
            <Card 
              hoverable 
              size="small"
              title={item.title} 
              onClick={() => history.push(`/blog/post/${item.slug}`)}
            >
              <Paragraph ellipsis={{ rows: 2 }}>{item.summary}</Paragraph>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};
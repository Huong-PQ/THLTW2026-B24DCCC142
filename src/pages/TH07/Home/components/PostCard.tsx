import React from 'react';
import { Card, Tag, Avatar, Typography, Space } from 'antd';
import { EyeOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import type { Post } from '@/services/blogService';

const { Meta } = Card;
const { Paragraph, Text } = Typography;

interface PostCardProps {
  post: Post;
  onTagClick: (tag: string) => void;
  onCardClick: (slug: string) => void;
}

export default ({ post, onTagClick, onCardClick }: PostCardProps) => {
  return (
    <Card
      hoverable
      cover={<img alt="cover" src={post.avatar} style={{ height: 150, objectFit: 'cover' }} />}
      onClick={() => onCardClick(post.slug)}
      actions={[
        <Space key="view"><EyeOutlined /> {post.views}</Space>,
        <Space key="date"><CalendarOutlined /> {post.createdAt}</Space>,
      ]}
    >
      <Meta
        avatar={<Avatar icon={<UserOutlined />} />}
        title={post.title}
        description={<Text type="secondary">{post.author}</Text>}
        style={{ marginBottom: 12 }}
      />
      <Paragraph ellipsis={{ rows: 2 }}>{post.summary}</Paragraph>
      
      {/* KHU VỰC THẺ TAG */}
      <div style={{ marginTop: 12 }}>
        {post.tags?.map(tag => (
          <Tag 
            color="cyan" 
            key={tag} 
            onClick={(e) => {
              e.stopPropagation(); // Ngăn click lọt xuống Card (chặn chuyển trang)
              onTagClick(tag); // Kích hoạt hàm lọc tag
            }}
            style={{ cursor: 'pointer' }} // Đổi trỏ chuột thành hình bàn tay
          >
            {tag}
          </Tag>
        ))}
      </div>
    </Card>
  );
};
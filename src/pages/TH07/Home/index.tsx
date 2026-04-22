import React, { useEffect, useState, useMemo } from 'react';
import { List, Input, Space, Typography, Tag, Card, Divider } from 'antd';
import { useModel, history } from 'umi';
import { debounce } from 'lodash';
import PostCard from './components/PostCard';
import type { Post } from '@/services/blogService';

const { Title, Text } = Typography;
const { CheckableTag } = Tag;

export default () => {
  const { list, tagList, fetchPosts, fetchTags, updatePostView } = useModel('blog');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
    fetchTags(); // Lấy danh sách tag từ model
  }, []);

  // Xử lý Debounce 300ms cho ô tìm kiếm
  const debouncedSearch = useMemo(
    () => debounce((value: string) => setSearchTerm(value), 300),
    []
  );

  // Logic lọc dữ liệu tổng hợp
  const filteredData = list.filter((post: Post) => {
    const matchStatus = post.status === 'Published';
    const matchSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTag = selectedTag ? post.tags?.includes(selectedTag) : true;
    return matchStatus && matchSearch && matchTag;
  });

  const handleCardClick = (slug: string) => {
    updatePostView(slug); 
    history.push(`/blog/post/${slug}`);
  };

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Card style={{ marginBottom: 24, borderRadius: 8 }}>
          <Title level={2}>Blog Cá Nhân</Title>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            {/* Thanh tìm kiếm */}
            <Input.Search
              placeholder="Nhập từ khóa tìm kiếm bài viết..."
              allowClear
              enterButton="Tìm kiếm"
              size="large"
              onChange={(e) => debouncedSearch(e.target.value)}
              style={{ maxWidth: 600 }}
            />

            <Divider style={{ margin: '12px 0' }} />

            {/* KHU VỰC LỌC TAG HỢP LÝ HƠN */}
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              <Text strong style={{ marginRight: 12, marginTop: 4, whiteSpace: 'nowrap' }}>
                Chủ đề:
              </Text>
              <Space wrap>
                <CheckableTag
                  checked={selectedTag === null}
                  onChange={() => setSelectedTag(null)}
                  style={{ fontSize: 14, padding: '4px 12px', border: '1px solid #d9d9d9' }}
                >
                  Tất cả
                </CheckableTag>
                {tagList.map((tag) => (
                  <CheckableTag
                    key={tag}
                    checked={selectedTag === tag}
                    onChange={(checked) => setSelectedTag(checked ? tag : null)}
                    style={{ fontSize: 14, padding: '4px 12px', border: '1px solid #d9d9d9' }}
                  >
                    {tag}
                  </CheckableTag>
                ))}
              </Space>
            </div>
          </Space>
        </Card>

        {/* Thông báo kết quả lọc */}
        {selectedTag || searchTerm ? (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary">
              Tìm thấy <strong>{filteredData.length}</strong> bài viết 
              {selectedTag && <> thuộc thẻ <strong>{selectedTag}</strong></>}
              {searchTerm && <> khớp với từ khóa "<strong>{searchTerm}</strong>"</>}
            </Text>
          </div>
        ) : null}

        {/* Danh sách bài viết */}
        <List
          grid={{ gutter: 24, xs: 1, sm: 2, md: 3, lg: 3, xl: 3, xxl: 3 }}
          pagination={{ 
            pageSize: 9, 
            hideOnSinglePage: true 
          }}
          dataSource={filteredData}
          renderItem={(item: Post) => (
            <List.Item>
              <PostCard 
                post={item} 
                onTagClick={(tag) => setSelectedTag(tag)}
                onCardClick={handleCardClick}
              />
            </List.Item>
          )}
        />
      </div>
    </div>
  );
};
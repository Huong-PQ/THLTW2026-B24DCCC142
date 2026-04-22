import { useState } from 'react';
import { getPosts, increaseView, addPost, updatePost, deletePost, getPostBySlug, getRelatedPosts, getTags, addTag, updateTag, deleteTag, Post } from '@/services/blogService';
import { message } from 'antd';

export default function useBlogModel() {
  const [list, setList] = useState<Post[]>([]);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [tagList, setTagList] = useState<string[]>([]); 

  const fetchPosts = async () => { setList(await getPosts()); };
  const fetchTags = async () => { setTagList(await getTags()); };

  const fetchPostDetail = async (slug: string) => {
    await increaseView(slug); 
    const post = await getPostBySlug(slug);
    if (post) {
      setCurrentPost(post);
      setRelatedPosts(await getRelatedPosts(slug, post.tags));
    }
  };

  const updatePostView = async (slug: string) => { await increaseView(slug); await fetchPosts(); };
  const createPost = async (values: any) => { await addPost({ ...values, author: 'Tấn' }); message.success('Thêm bài viết thành công!'); await fetchPosts(); };
  const editPost = async (id: number, values: any) => { await updatePost(id, values); message.success('Cập nhật thành công!'); await fetchPosts(); };
  const removePost = async (id: number) => { await deletePost(id); message.success('Đã xóa bài viết!'); await fetchPosts(); };

  // --- Chức năng của Tag ---
  const createTag = async (tagName: string) => {
    await addTag(tagName);
    message.success('Thêm thẻ thành công!');
    await fetchTags();
  };

  const editTag = async (oldTag: string, newTag: string) => {
    await updateTag(oldTag, newTag);
    message.success('Sửa thẻ thành công!');
    await fetchTags();
    await fetchPosts(); // Cập nhật lại bài viết vì thẻ trong bài viết đã bị đổi tên
  };

  const removeTag = async (tagName: string) => {
    await deleteTag(tagName);
    message.success('Đã xóa thẻ khỏi hệ thống!');
    await fetchTags();
    await fetchPosts();
  };

  return { 
    list, currentPost, relatedPosts, tagList, 
    fetchPosts, fetchPostDetail, fetchTags,
    updatePostView, createPost, editPost, removePost,
    createTag, editTag, removeTag
  };
}
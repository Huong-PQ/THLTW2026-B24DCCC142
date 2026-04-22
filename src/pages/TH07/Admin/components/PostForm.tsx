import React from 'react';
import { Form, Input, Select, Button } from 'antd';

export default ({ form, onFinish }: any) => {
  return (
    <Form form={form} layout="vertical" onFinish={onFinish}>
      <Form.Item name="title" label="Tiêu đề bài viết" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="slug" label="Slug (URL không dấu)" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="avatar" label="Link ảnh đại diện (URL)" rules={[{ required: true }]}><Input /></Form.Item>
      <Form.Item name="summary" label="Tóm tắt nội dung"><Input.TextArea rows={2} /></Form.Item>
      <Form.Item name="content" label="Nội dung chi tiết (Hỗ trợ Markdown)" rules={[{ required: true }]}><Input.TextArea rows={8} /></Form.Item>
      <Form.Item name="tags" label="Thẻ bài viết"><Select mode="tags" placeholder="Nhập tag và Enter" /></Form.Item>
      <Form.Item name="status" label="Trạng thái"><Select><Select.Option value="Draft">Nháp</Select.Option><Select.Option value="Published">Đã đăng</Select.Option></Select></Form.Item>
    </Form>
  );
};
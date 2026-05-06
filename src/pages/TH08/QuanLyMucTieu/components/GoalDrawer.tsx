import React, { useEffect } from 'react';
import { Drawer, Form, Input, InputNumber, Select, DatePicker, Button, Space } from 'antd';
import dayjs from 'dayjs';

interface GoalDrawerProps {
  visible: boolean;
  onClose: () => void;
  onFinish: (values: any) => void;
}

const GoalDrawer: React.FC<GoalDrawerProps> = ({ visible, onClose, onFinish }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) form.resetFields();
  }, [visible, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onFinish({
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
        currentValue: 0, // Mặc định khi tạo mới là 0
        status: 'Đang thực hiện'
      });
    });
  };

  return (
    <Drawer
      title="Thêm mục tiêu mới"
      width={400}
      onClose={onClose}
      visible={visible}
      extra={
        <Space>
          <Button onClick={onClose}>Hủy</Button>
          <Button type="primary" onClick={handleSubmit}>Tạo mục tiêu</Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true }]}>
          <Input placeholder="VD: Giảm 5kg trong 2 tháng" />
        </Form.Item>
        <Form.Item name="type" label="Loại mục tiêu" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="Giảm cân">Giảm cân</Select.Option>
            <Select.Option value="Tăng cơ">Tăng cơ</Select.Option>
            <Select.Option value="Cải thiện sức bền">Cải thiện sức bền</Select.Option>
            <Select.Option value="Khác">Khác</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="targetValue" label="Giá trị mục tiêu" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="deadline" label="Hạn chót (Deadline)" rules={[{ required: true }]}>
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default GoalDrawer;
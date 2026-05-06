import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, DatePicker } from 'antd';
import dayjs from 'dayjs';

interface TaskModalProps {
  visible: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  initialValues?: any;
}

const TaskModal: React.FC<TaskModalProps> = ({ visible, onCancel, onFinish, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        // Parse ngày tháng nạp vào form khi edit
        form.setFieldsValue({
          ...initialValues,
          deadline: initialValues.deadline ? dayjs(initialValues.deadline) : null,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, initialValues, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      // Chuyển format date thành string trước khi lưu
      const formattedValues = {
        ...values,
        deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : null,
      };
      onFinish(formattedValues);
      form.resetFields();
    });
  };

  return (
    <Modal
      title={initialValues ? "Chỉnh sửa công việc" : "Thêm công việc mới"}
      visible={visible}
      onCancel={onCancel}
      onOk={handleSubmit}
      okText="Lưu"
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Tên công việc" rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}>
          <Input placeholder="Nhập tên công việc" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={3} placeholder="Mô tả chi tiết" />
        </Form.Item>

        <Form.Item name="deadline" label="Deadline" rules={[{ required: true, message: 'Vui lòng chọn hạn chót!' }]}>
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
        </Form.Item>

        <Form.Item name="priority" label="Mức độ ưu tiên" rules={[{ required: true, message: 'Vui lòng chọn mức độ!' }]}>
          <Select>
            <Select.Option value="Cao">Cao</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Thấp">Thấp</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="status" label="Trạng thái" initialValue="Cần làm">
          <Select>
            <Select.Option value="Cần làm">Cần làm</Select.Option>
            <Select.Option value="Đang làm">Đang làm</Select.Option>
            <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="tag" label="Tag (Nhãn)">
          <Input placeholder="VD: Frontend, Backend, Design..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;
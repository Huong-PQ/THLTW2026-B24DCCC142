import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select, DatePicker, Switch } from 'antd';
import dayjs from 'dayjs';

interface WorkoutModalProps {
  visible: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  initialData?: any;
}

const WorkoutModal: React.FC<WorkoutModalProps> = ({ visible, onCancel, onFinish, initialData }) => {
  const [form] = Form.useForm();

  // Load dữ liệu cũ khi ấn "Sửa"
  useEffect(() => {
    if (visible) {
      if (initialData) {
        form.setFieldsValue({
          ...initialData,
          date: dayjs(initialData.date),
          status: initialData.status === 'Hoàn thành',
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ status: true, date: dayjs() }); // Mặc định là Hoàn thành và ngày hôm nay
      }
    }
  }, [visible, initialData, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
        status: values.status ? 'Hoàn thành' : 'Bỏ lỡ',
      };
      onFinish(formattedValues);
    });
  };

  return (
    <Modal
      title={initialData ? 'Chỉnh sửa buổi tập' : 'Thêm buổi tập mới'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="date" label="Ngày tập" rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}>
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
        </Form.Item>
        <Form.Item name="type" label="Loại bài tập" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="Cardio">Cardio</Select.Option>
            <Select.Option value="Strength">Strength</Select.Option>
            <Select.Option value="Yoga">Yoga</Select.Option>
            <Select.Option value="HIIT">HIIT</Select.Option>
            <Select.Option value="Other">Khác</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="calories" label="Calo đốt (kcal)" rules={[{ required: true }]}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="notes" label="Ghi chú">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item name="status" label="Trạng thái" valuePropName="checked">
          <Switch checkedChildren="Hoàn thành" unCheckedChildren="Bỏ lỡ" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default WorkoutModal;
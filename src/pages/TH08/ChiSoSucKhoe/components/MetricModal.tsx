import React, { useEffect } from 'react';
import { Modal, Form, InputNumber, DatePicker } from 'antd';
import dayjs from 'dayjs';

interface MetricModalProps {
  visible: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  initialData?: any;
}

const MetricModal: React.FC<MetricModalProps> = ({ visible, onCancel, onFinish, initialData }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (initialData) {
        form.setFieldsValue({ ...initialData, date: dayjs(initialData.date) });
      } else {
        form.resetFields();
        form.setFieldsValue({ date: dayjs() });
      }
    }
  }, [visible, initialData, form]);

  return (
    <Modal
      title={initialData ? 'Sửa chỉ số' : 'Thêm chỉ số sức khỏe'}
      visible={visible}
      onOk={() => form.validateFields().then((vals) => onFinish({ ...vals, date: vals.date.format('YYYY-MM-DD') }))}
      onCancel={onCancel}
      okText="Lưu"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="date" label="Ngày" rules={[{ required: true }]}>
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="heartRate" label="Nhịp tim lúc nghỉ (bpm)">
          <InputNumber min={30} max={200} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name="sleep" label="Giờ ngủ (tiếng)">
          <InputNumber min={0} max={24} style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default MetricModal;
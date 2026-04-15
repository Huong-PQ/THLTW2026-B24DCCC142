import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select, message } from 'antd';

// Định nghĩa cấu trúc dữ liệu của 1 phòng học
export interface Room {
  id: string;
  name: string;
  capacity: number;
  type: string;
  manager: string;
}

interface ModalProps {
  visible: boolean;
  onCancel: () => void;
  onSave: (values: Room) => void;
  initialData?: Room | null;
  existingRooms: Room[];
}

const ModalPhongHoc: React.FC<ModalProps> = ({ visible, onCancel, onSave, initialData, existingRooms }) => {
  const [form] = Form.useForm();

  // Đổ dữ liệu vào Form nếu là đang "Sửa", hoặc làm trắng Form nếu "Thêm mới"
  useEffect(() => {
    if (visible) {
      if (initialData) {
        form.setFieldsValue(initialData);
      } else {
        form.resetFields();
      }
    }
  }, [visible, initialData, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      onSave(values);
      form.resetFields();
    }).catch(() => {
      message.error('Vui lòng kiểm tra lại các thông tin chưa hợp lệ!');
    });
  };

  // Hàm tự động kiểm tra trùng lặp Mã phòng hoặc Tên phòng
  const checkDuplicate = (field: 'id' | 'name') => {
    return () => ({
      validator(_: any, value: string) {
        if (!value) return Promise.resolve();
        const isDuplicate = existingRooms.some(
          (room) => room[field] === value && room.id !== initialData?.id
        );
        if (isDuplicate) {
          return Promise.reject(new Error(`${field === 'id' ? 'Mã' : 'Tên'} phòng đã tồn tại!`));
        }
        return Promise.resolve();
      },
    });
  };

  return (
    <Modal
      title={initialData ? 'Chỉnh sửa phòng học' : 'Thêm mới phòng học'}
      visible={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Lưu dữ liệu"
      cancelText="Hủy bỏ"
    >
      <Form form={form} layout="vertical" name="room_form">
        <Form.Item
          name="id"
          label="Mã phòng"
          rules={[
            { required: true, message: 'Mã phòng không được để trống!' },
            { max: 10, message: 'Mã phòng tối đa 10 ký tự!' },
            checkDuplicate('id')
          ]}
        >
          <Input disabled={!!initialData} placeholder="VD: P101, H202" />
        </Form.Item>

        <Form.Item
          name="name"
          label="Tên phòng"
          rules={[
            { required: true, message: 'Tên phòng không được để trống!' },
            { max: 50, message: 'Tên phòng tối đa 50 ký tự!' },
            checkDuplicate('name')
          ]}
        >
          <Input placeholder="VD: Phòng máy tính khu A" />
        </Form.Item>

        <Form.Item
          name="type"
          label="Loại phòng"
          rules={[{ required: true, message: 'Vui lòng chọn loại phòng!' }]}
        >
          <Select placeholder="Chọn loại phòng">
            <Select.Option value="Lý thuyết">Lý thuyết</Select.Option>
            <Select.Option value="Thực hành">Thực hành</Select.Option>
            <Select.Option value="Hội trường">Hội trường</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="capacity"
          label="Số chỗ ngồi"
          rules={[
            { required: true, message: 'Vui lòng nhập số chỗ ngồi!' },
            { type: 'number', min: 10, max: 200, message: 'Số chỗ ngồi phải từ 10 đến 200!' }
          ]}
        >
          <InputNumber style={{ width: '100%' }} placeholder="Nhập số (10 - 200)" />
        </Form.Item>

        <Form.Item
          name="manager"
          label="Người phụ trách"
          rules={[{ required: true, message: 'Vui lòng phân công người phụ trách!' }]}
        >
          <Select placeholder="Chọn giảng viên phụ trách">
            <Select.Option value="Nguyễn Văn A">Nguyễn Văn A</Select.Option>
            <Select.Option value="Trần Thị B">Trần Thị B</Select.Option>
            <Select.Option value="Lê Văn C">Lê Văn C</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalPhongHoc;
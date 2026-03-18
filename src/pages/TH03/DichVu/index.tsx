import { useState, useEffect } from 'react';
import { Button, Form, Input, Modal, Table, InputNumber } from 'antd';

export default function DichVu() {
  const [list, setList] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem('dv') || '[]'));
  }, []);

  const save = (v: any) => {
    const data = JSON.parse(localStorage.getItem('dv') || '[]');

    data.push({
      id: Date.now(),
      name: v.name,
      price: Number(v.price) || 0,
      duration: Number(v.duration), 
    });

    localStorage.setItem('dv', JSON.stringify(data));
    setList(data);
    setOpen(false);
    form.resetFields();
  };

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Thêm dịch vụ
      </Button>

      <Table
        rowKey="id"
        dataSource={list}
        columns={[
          { title: 'Tên', dataIndex: 'name' },
          { title: 'Giá', dataIndex: 'price' },
          {
            title: 'Thời gian',
            render: (r) => `${r.duration} phút`,
          },
        ]}
      />

      <Modal
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={save} layout="vertical">
          <Form.Item
            name="name"
            label="Tên dịch vụ"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
  name="price"
  label="Giá (VNĐ)"
  rules={[{ required: true, message: 'Phải nhập giá' }]}
>
  <InputNumber
    style={{ width: '100%' }}
    min={0}
    step={1000}
    formatter={(value) =>
      value ? `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''
    }
    parser={(value) =>
      value ? Number(value.replace(/\$\s?|(,*)/g, '')) : 0
    }
    placeholder="VD: 100000"
  />
</Form.Item>

          <Form.Item
            name="duration"
            label="Thời gian (phút)"
            rules={[{ required: true, message: 'Phải nhập thời gian' }]}
          >
            <InputNumber
              min={10}
              step={10}
              style={{ width: '100%' }}
              placeholder="VD: 30, 60, 90"
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
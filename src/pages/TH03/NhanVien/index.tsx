import { useEffect, useState } from 'react';
import { Button, Form, Input, Modal, Table, TimePicker } from 'antd';
import dayjs from 'dayjs';

export default function NhanVien() {
  const [list, setList] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem('nv') || '[]'));
  }, []);

  const save = (values: any) => {
    const data = JSON.parse(localStorage.getItem('nv') || '[]');

    data.push({
      id: Date.now(),
      name: values.name,
      max: Number(values.max),
      work_start: values.work_start.format('HH:mm'),
      work_end: values.work_end.format('HH:mm'),
    });

    localStorage.setItem('nv', JSON.stringify(data));
    setList(data);
    setOpen(false);
    form.resetFields();
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Thêm</Button>

      <Table
        rowKey="id"
        dataSource={list}
        columns={[
          { title: 'Tên', dataIndex: 'name' },
          { title: 'Max/ngày', dataIndex: 'max' },
          { title: 'Giờ làm', render: (r) => `${r.work_start} - ${r.work_end}` },
        ]}
      />

      <Modal visible={open} onCancel={() => setOpen(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={save}>
          <Form.Item name="name" rules={[{ required: true }]}>
            <Input placeholder="Tên" />
          </Form.Item>

          <Form.Item name="max" rules={[{ required: true }]}>
            <Input placeholder="Số khách/ngày" />
          </Form.Item>

          <Form.Item name="work_start" rules={[{ required: true }]}>
            <TimePicker format="HH:mm" />
          </Form.Item>

          <Form.Item name="work_end" rules={[{ required: true }]}>
            <TimePicker format="HH:mm" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
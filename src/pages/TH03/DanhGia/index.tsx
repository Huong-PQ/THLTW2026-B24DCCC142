import { useEffect, useState } from 'react';
import { Form, Select, Input, Button, Table } from 'antd';

const { Option } = Select;

export default function DanhGia() {
  const [form] = Form.useForm();
  const [listNV, setListNV] = useState<any[]>([]);
  const [listLich, setListLich] = useState<any[]>([]);
  const [listDG, setListDG] = useState<any[]>([]);

  useEffect(() => {
    setListNV(JSON.parse(localStorage.getItem('nv') || '[]'));
    setListLich(JSON.parse(localStorage.getItem('lich') || '[]'));
    setListDG(JSON.parse(localStorage.getItem('dg') || '[]'));
  }, []);

  // ✅ chỉ lấy lịch hoàn thành
  const completed = listLich.filter(
    (l) => l.status === 'Hoàn thành'
  );

  // ✅ lấy danh sách nhân viên KHÔNG TRÙNG
  const uniqueNV = [
    ...new Set(completed.map((l) => l.employee_id)),
  ];

  const getName = (id: number) => {
    const nv = listNV.find(
      (x) => Number(x.id) === Number(id)
    );
    return nv ? nv.name : 'Không rõ';
  };

  const submit = (values: any) => {
    const newDG = {
      id: Date.now(),
      employee_id: Number(values.employee_id),
      rating: Number(values.rating),
      content: values.content,
      reply: '',
    };

    const newList = [...listDG, newDG];
    setListDG(newList);
    localStorage.setItem('dg', JSON.stringify(newList));

    form.resetFields();
  };

  // ✅ tính trung bình
  const avg = (id: number) => {
    const arr = listDG.filter(
      (x) => Number(x.employee_id) === Number(id)
    );
    if (arr.length === 0) return 0;

    return (
      arr.reduce((sum, i) => sum + i.rating, 0) /
      arr.length
    ).toFixed(1);
  };

  const reply = (id: number) => {
    const text = prompt('Nhập phản hồi:');
    if (!text) return;

    const newList = listDG.map((i) =>
      i.id === id ? { ...i, reply: text } : i
    );

    setListDG(newList);
    localStorage.setItem('dg', JSON.stringify(newList));
  };

  return (
    <>
      {/* FORM */}
      <Form form={form} onFinish={submit} layout="inline">
        <Form.Item name="employee_id" rules={[{ required: true }]}>
          <Select placeholder="Chọn nhân viên" style={{ width: 200 }}>
            {uniqueNV.map((id) => (
              <Option key={id} value={id}>
                {getName(id)}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="rating" rules={[{ required: true }]}>
          <Select placeholder="Điểm" style={{ width: 100 }}>
            <Option value={1}>1</Option>
            <Option value={2}>2</Option>
            <Option value={3}>3</Option>
            <Option value={4}>4</Option>
            <Option value={5}>5</Option>
          </Select>
        </Form.Item>

        <Form.Item name="content">
          <Input placeholder="Nội dung" style={{ width: 200 }} />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Gửi
        </Button>
      </Form>

      {/* TABLE */}
      <Table
        rowKey="id"
        dataSource={listDG}
        style={{ marginTop: 20 }}
        columns={[
          {
            title: 'Nhân viên',
            render: (_, r) => getName(r.employee_id),
          },
          { title: 'Điểm', dataIndex: 'rating' },
          { title: 'Nội dung', dataIndex: 'content' },
          { title: 'Phản hồi từ nhân viên', dataIndex: 'reply' },
          {
            title: 'Trung bình',
            render: (_, r) => avg(r.employee_id),
          },
          {
            title: 'Action',
            render: (_, r) => (
              <a onClick={() => reply(r.id)}>Phản hồi</a>
            ),
          },
        ]}
      />
    </>
  );
}
import { Form, Select, DatePicker, TimePicker, Button, message } from 'antd';

const toMinute = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

export default function DatLich() {
  const [form] = Form.useForm();

  const nv = JSON.parse(localStorage.getItem('nv') || '[]');
  const dv = JSON.parse(localStorage.getItem('dv') || '[]');

  const onFinish = (v: any) => {
    let list = JSON.parse(localStorage.getItem('lich') || '[]');

    const emp = nv.find((i: any) => i.id === v.employee_id);
    const service = dv.find((i: any) => i.id === v.service_id);

    // 🔥 VALIDATE CỨNG
    if (!emp) return message.error('Không tìm thấy nhân viên');
    if (!service) return message.error('Không tìm thấy dịch vụ');
    if (!service.duration) return message.error('Dịch vụ chưa có duration');

    const date = v.date.format('YYYY-MM-DD');
    const time = v.time.format('HH:mm');

    const newStart = toMinute(time);
    const newEnd = newStart + Number(service.duration);

    // check giờ lm
    const startWork = toMinute(emp.work_start);
    const endWork = toMinute(emp.work_end);

    if (newStart < startWork || newEnd > endWork) {
      return message.error('Ngoài giờ làm việc');
    }

    //check trùng lịch
    const isOverlap = list.some((i: any) => {
      if (i.employee_id !== v.employee_id || i.date !== date) return false;

      const oldStart = toMinute(i.time);

      const oldService = dv.find((d: any) => d.id === i.service_id);
      if (!oldService?.duration) return false;

      const oldEnd = oldStart + Number(oldService.duration);

      return newStart < oldEnd && oldStart < newEnd;
    });

    if (isOverlap) {
      return message.error('Trùng thời gian làm việc');
    }

    // check max/ngày
    const count = list.filter(
      (i: any) =>
        i.employee_id === v.employee_id && i.date === date,
    ).length;

    if (count >= Number(emp.max)) {
      return message.error('Nhân viên đã đủ khách trong ngày');
    }

    //lưu
    list.push({
      id: Date.now(),
      employee_id: v.employee_id,
      service_id: v.service_id,
      date,
      time,
      price: Number(service.price) || 0,
      duration: Number(service.duration),
      status: 'Chờ duyệt',
    });

    localStorage.setItem('lich', JSON.stringify(list));

    message.success('Đặt lịch thành công');
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={onFinish}>
      <Form.Item name="employee_id" rules={[{ required: true }]}>
        <Select placeholder="Chọn nhân viên">
          {nv.map((i: any) => (
            <Select.Option key={i.id} value={i.id}>
              {i.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item name="service_id" rules={[{ required: true }]}>
        <Select placeholder="Chọn dịch vụ">
          {dv.map((i: any) => (
            <Select.Option key={i.id} value={i.id}>
              {i.name} ({i.duration} phút)
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item name="date" rules={[{ required: true }]}>
        <DatePicker />
      </Form.Item>

      <Form.Item name="time" rules={[{ required: true }]}>
        <TimePicker format="HH:mm" minuteStep={1} />
      </Form.Item>

      <Button htmlType="submit" type="primary">
        Đặt lịch
      </Button>
    </Form>
  );
}
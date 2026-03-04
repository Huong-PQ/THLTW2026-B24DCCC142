import React, {useEffect, useState} from 'react';
import {Card, Input, Button, List, DatePicker, InputNumber, Space, Select, Divider, message} from 'antd';
import dayjs from 'dayjs';

interface MonHoc{
  id:string;
  ten:string;
  mucTieu:number;
}
interface LichHoc{
  id:string;
  monId: string;
  ngay:string;
  soGio:number;
  noiDung: string;
}

const QuanLyHocTap= ()=> {
  const [monHoc, setMonHoc] = useState<MonHoc[]>([]);
  const [lichHoc, setLichHoc] = useState<LichHoc[]>([]);
  const [tenMon, setTenMon] = useState('');
  const [mucTieuTong, setMucTieuTong] = useState(0);

  const [form, setForm] = useState<LichHoc>({
    id: '',
    monId: '',
    ngay: '',
    soGio: 0,
    noiDung: ''
  });

  // load dữ liệu
  useEffect(() => {
    const mh = localStorage.getItem('monHoc');
    const lh = localStorage.getItem('lichHoc');
    const mt = localStorage.getItem('mucTieuTong');
    if (mh) setMonHoc(JSON.parse(mh));
    if (lh) setLichHoc(JSON.parse(lh));
    if (mt) setMucTieuTong(Number(mt));
  }, []);
  useEffect(() => {
    localStorage.setItem('monHoc', JSON.stringify(monHoc));
  }, [monHoc]);
  useEffect(() => {
    localStorage.setItem('lichHoc', JSON.stringify(lichHoc));
  }, [lichHoc]);
  useEffect(() => {
    localStorage.setItem('mucTieuTong', mucTieuTong.toString());
  }, [mucTieuTong]);

  // thêm môn
  const themMon=()=> {
    if (!tenMon) {
      message.warning('Nhập tên môn');
      return;
    }
    const monMoi: MonHoc = {
      id: Date.now().toString(),
      ten: tenMon,
      mucTieu: 0
    };

    setMonHoc([...monHoc, monMoi]);
    setTenMon('');
  };

  // xóa môn
  const xoaMon = (id: string)=>{
    setMonHoc(monHoc.filter(m => m.id !== id));
    setLichHoc(lichHoc.filter(l => l.monId !== id));
  };

  // thêm lịch học
  const themLich =() =>{
    if (!form.monId || !form.ngay) {
      message.warning('Chọn môn và ngày');
      return;
    }

    const lichMoi = {
      ...form,
      id: Date.now().toString()
    };

    setLichHoc([...lichHoc, lichMoi]);

    setForm({
      id: '',
      monId: '',
      ngay: '',
      soGio: 0,
      noiDung: ''
    });
  };

  const xoaLich = (id: string) => {
    setLichHoc(lichHoc.filter(l => l.id!== id));
  };

  // tính tổng giờ 1 môn trong tháng
  const tinhTongGio = (monId: string) =>{
    return lichHoc
      .filter(l =>l.monId === monId &&
        dayjs(l.ngay).month() === dayjs().month()
      )
      .reduce((tong, l) => tong + l.soGio, 0);
  };

  // tính phần trăm tiến độ
  const tinhPhanTram = (tong: number, mucTieu: number) => {
    if (!mucTieu) return 0;
    return Math.round((tong / mucTieu) * 100);
  };

  const tongTatCa = ()=> {
    return lichHoc
      .filter(l => dayjs(l.ngay).month() === dayjs().month())
      .reduce((tong, l) => tong + l.soGio, 0);
  };

  return (
    <div>
       {/* Môn học */}
      <Card title="Danh mục môn học" style={{ marginBottom: 20 }}>
        <Space>
          <Input
            placeholder="Tên môn"
            value={tenMon}
            onChange={(e) => setTenMon(e.target.value)}
          />
          <Button type="primary" onClick={themMon}>
            Thêm
          </Button>
        </Space>
        <List
          style={{ marginTop: 20 }}
          dataSource={monHoc}
          renderItem={(item) => {
            const tong = tinhTongGio(item.id);
            const pt = tinhPhanTram(tong, item.mucTieu);
            return (
              <List.Item>
                <div>
                  <b>{item.ten}</b>
                  <br />
                  Mục tiêu tháng:
                  <InputNumber
                    value={item.mucTieu}
                    onChange={(value) =>
                      setMonHoc(monHoc.map(m =>
                        m.id === item.id ? { ...m, mucTieu: value || 0 } : m
                      ))
                    }
                    style={{ marginLeft: 10 }}
                  />
                  <br />
                  Tổng giờ: {tong}
                  <br />
                  Trạng thái: {pt >= 100 ? 'Hoàn thành' : 'Chưa hoàn thành'}
                  <br />
                  <Button danger size="small" onClick={() => xoaMon(item.id)}>
                    Xóa
                  </Button>
                </div>
              </List.Item>
            );
          }}
        />
      </Card>

      {/* Mục tiểu tổng */}
      <Card title="Mục tiêu tổng tháng" style={{ marginBottom: 20 }}>
        <InputNumber
          value={mucTieuTong}
          onChange={(value) => setMucTieuTong(value || 0)}
        />
        <Divider />
        Tổng giờ đã học: {tongTatCa()}
        <br />
        Trạng thái: {
        tinhPhanTram(tongTatCa(), mucTieuTong) >= 100
            ? 'Hoàn thành'
            : 'Chưa hoàn thành'
        }
      </Card>

      {/* lịch học*/}
      <Card title="Quản lý lịch học">
        <Space direction="vertical" style={{ width: '100%' }}>

          <Select
            placeholder="Chọn môn"
            value={form.monId}
            onChange={(value) => setForm({ ...form, monId: value })}
          >
            {monHoc.map(m => (
              <Select.Option key={m.id} value={m.id}>
                {m.ten}
              </Select.Option>
            ))}
          </Select>

          <DatePicker
            onChange={(value) =>
              setForm({ ...form, ngay: value?.toISOString() || '' })
            }
          />

          <InputNumber
            placeholder="Số giờ"
            onChange={(value) =>
              setForm({ ...form, soGio: value || 0 })
            }
          />

          <Input
            placeholder="Nội dung học"
            value={form.noiDung}
            onChange={(e) =>
              setForm({ ...form, noiDung: e.target.value })
            }
          />

          <Button type="primary" onClick={themLich}>
            Thêm lịch
          </Button>
        </Space>

        <List
          style={{ marginTop: 20 }}
          dataSource={lichHoc}
          renderItem={(item) => (
            <List.Item>
              <div>
                <b>{monHoc.find(m => m.id === item.monId)?.ten}</b>
                <br />
                {dayjs(item.ngay).format('DD/MM/YYYY')}
                <br />
                {item.soGio} giờ
                <br />
                {item.noiDung}
                <br />
                <Button danger size="small" onClick={() => xoaLich(item.id)}>
                  Xóa
                </Button>
              </div>
            </List.Item>
          )}
        />
      </Card>

    </div>
  );
};

export default QuanLyHocTap;
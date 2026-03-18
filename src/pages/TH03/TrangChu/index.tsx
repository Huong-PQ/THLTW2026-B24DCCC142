import React, { useEffect, useState } from 'react';
import { Table } from 'antd';

export default () => {
  const [lich, setLich] = useState<any[]>([]);
  const [nv, setNV] = useState<any[]>([]);
  const [dv, setDV] = useState<any[]>([]);

  useEffect(() => {
    setLich(JSON.parse(localStorage.getItem('lich') || '[]'));
    setNV(JSON.parse(localStorage.getItem('nv') || '[]'));
    setDV(JSON.parse(localStorage.getItem('dv') || '[]'));
  }, []);


  const getNV = (id: number) =>
    nv.find((x) => Number(x.id) === Number(id))?.name || 'Không rõ';

  const getDV = (id: number) =>
    dv.find((x) => Number(x.id) === Number(id))?.name || 'Không rõ';


//   tổng doanh thu
  const totalRevenue = lich
  .filter((l) => l.status === 'Hoàn thành') 
  .reduce((sum, l) => {
    const price = Number(l.price);
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  // theo ngày
  const byDay: any = {};
  lich.forEach((l) => {
    if (!byDay[l.date]) byDay[l.date] = 0;
    byDay[l.date]++;
  });

  const dayData = Object.keys(byDay).map((date) => ({
    date,
    count: byDay[date],
  }));

  // theo tháng
  const byMonth: any = {};
  lich.forEach((l) => {
    const month = l.date?.slice(0, 7); // YYYY-MM
    if (!byMonth[month]) byMonth[month] = 0;
    byMonth[month]++;
  });

  const monthData = Object.keys(byMonth).map((m) => ({
    month: m,
    count: byMonth[m],
  }));

  //doanh thu theo dịch vụ
  const revDV: any = {};
  lich.forEach((l) => {
    if (l.status !== 'Hoàn thành') return;
    const id = l.service_id;
    if (!revDV[id]) revDV[id] = 0;
    revDV[id] += Number(l.price || 0);
  });

  const dvData = Object.keys(revDV).map((id) => ({
    name: getDV(Number(id)),
    revenue: revDV[id],
  }));

  //theo nhân viên
  const revNV: any = {};
  lich.forEach((l) => {
    if (l.status !== 'Hoàn thành') return;
    const id = l.employee_id;
    if (!revNV[id]) revNV[id] = 0;
    revNV[id] += Number(l.price || 0);
  });

  const nvData = Object.keys(revNV).map((id) => ({
    name: getNV(Number(id)),
    revenue: revNV[id],
  }));

  return (
    <>
      <h2>Lịch theo ngày</h2>
      <Table
        rowKey="date"
        dataSource={dayData}
        columns={[
          { title: 'Ngày', dataIndex: 'date' },
          { title: 'Số lịch', dataIndex: 'count' },
        ]}
        pagination={false}
      />

      <h2 style={{ marginTop: 30 }}> Lịch theo tháng</h2>
      <Table
        rowKey="month"
        dataSource={monthData}
        columns={[
          { title: 'Tháng', dataIndex: 'month' },
          { title: 'Số lịch', dataIndex: 'count' },
        ]}
        pagination={false}
      />

      <h2 style={{ marginTop: 30 }}>Doanh thu theo dịch vụ</h2>
      <Table
        rowKey="name"
        dataSource={dvData}
        columns={[
          { title: 'Dịch vụ', dataIndex: 'name' },
          { title: 'Doanh thu', dataIndex: 'revenue' },
        ]}
        pagination={false}
      />

      <h2 style={{ marginTop: 30 }}>Doanh thu theo nhân viên</h2>
      <Table
        rowKey="name"
        dataSource={nvData}
        columns={[
          { title: 'Nhân viên', dataIndex: 'name' },
          { title: 'Doanh thu', dataIndex: 'revenue' },
        ]}
        pagination={false}
      />
      <br /><h2> Tổng doanh thu: {totalRevenue.toLocaleString()} VND</h2>
    </>
  );
};
import React, { useState } from 'react';
import { Button, Table } from 'antd';

const luaChon = ['Kéo', 'Búa', 'Bao'];

export default function Bai1() {
  const [lichSu, setLichSu] = useState<any[]>([]);

  const choi = (nguoiChoi: string) => {
    const may = luaChon[Math.floor(Math.random() * 3)];

    let ketQua = '';

    if (nguoiChoi === may) ketQua = 'Hòa';
    else if (
      (nguoiChoi === 'Kéo' && may === 'Bao') ||
      (nguoiChoi === 'Bao' && may === 'Búa') ||
      (nguoiChoi === 'Búa' && may === 'Kéo')
    )
      ketQua = 'Thắng';
    else ketQua = 'Thua';

    setLichSu([
      ...lichSu,
      { key: lichSu.length, nguoiChoi, may, ketQua },
    ]);
  };

  const cot = [
    { title: 'Người chơi', dataIndex: 'nguoiChoi' },
    { title: 'Máy', dataIndex: 'may' },
    { title: 'Kết quả', dataIndex: 'ketQua' },
  ];

  return (
    <>
      <h2>Oẳn tù tì</h2>

      <Button onClick={() => choi('Kéo')}>Kéo</Button>
      <Button onClick={() => choi('Búa')} style={{ marginLeft: 10 }}>Búa</Button>
      <Button onClick={() => choi('Bao')} style={{ marginLeft: 10 }}>Bao</Button>
      <Table columns={cot} dataSource={lichSu} style={{ margin: 20 }} />
    </>
  );
}
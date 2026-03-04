import React, { useState } from 'react';
import { Card, Input, Button } from 'antd';

const DoanSo = () =>{
  const [soNgauNhien, setSoNgauNhien] = useState(Math.floor(Math.random()* 100) + 1);
  const [soDoan, setSoDoan] = useState('');
  const [thongBao, setThongBao]= useState('');
  const [soLuot, setSoLuot]= useState(10);
  const [ketThuc, setKetThuc] = useState(false);

  const xuLyDoan = () => {
    if (ketThuc) return;
    const so = Number(soDoan);
    if (!so || so < 1 || so > 100) {
      setThongBao('Vui lòng nhập số từ 1 đến 100');
      return;
    }
    if (so === soNgauNhien) {
      setThongBao(' Chúc mừng! Bạn đã đoán đúng!');
      setKetThuc(true);
    }
    else if (so < soNgauNhien) {setThongBao('Bạn đoán quá thấp!');} 
    else {setThongBao('Bạn đoán quá cao!');}
    setSoLuot(prev => prev-1);
    if (soLuot-1 === 0 && so!== soNgauNhien) {
      setThongBao(`Bạn đã hết lượt! Số đúng là ${soNgauNhien}`);
      setKetThuc(true);
    }
    setSoDoan('');
  };

  const choiLai=()=> {
    setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
    setSoLuot(10);
    setThongBao('');
    setKetThuc(false);
  };

  return (
    <Card title=" Trò chơi đoán số" style={{ maxWidth: 500 }}>
      <p>Bạn còn {soLuot} lượt</p>
      <Input
        value={soDoan}
        onChange={e => setSoDoan(e.target.value)}
        placeholder="Nhập số từ 1 đến 100"
        disabled={ketThuc}
      />
      <Button
        type="primary"
        onClick={xuLyDoan}
        style={{ marginTop: 10 }}
        disabled={ketThuc}
      >
        Đoán
      </Button>
      <Button onClick={choiLai} style={{ marginLeft: 10 }}>
        Chơi lại
      </Button>
      <p style={{ marginTop: 20 }}>{thongBao}</p>
    </Card>
  );
};

export default DoanSo;
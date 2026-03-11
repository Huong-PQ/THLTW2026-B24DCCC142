import React, { useState } from "react";
import { Tabs, Input, Button, Table, Select, message } from "antd";

const { TabPane } = Tabs;
const { Option } = Select;

export default function Bai2() {

  // ===== KHỐI KIẾN THỨC =====
  const [tenKhoi, setTenKhoi] = useState("");
  const [tongQuan, setTongQuan] = useState("");
  const [chuyenSau, setChuyenSau] = useState("");
  const [danhSachKhoi, setDanhSachKhoi] = useState<any[]>([]);

  const themKhoi = () => {
    if (!tenKhoi) return;

    setDanhSachKhoi([
      ...danhSachKhoi,
      {
        key: danhSachKhoi.length,
        tenKhoi,
        tongQuan,
        chuyenSau
      }
    ]);

    setTenKhoi("");
    setTongQuan("");
    setChuyenSau("");
  };

  // ===== MÔN HỌC =====
  const [maMon, setMaMon] = useState("");
  const [tenMon, setTenMon] = useState("");
  const [tinChi, setTinChi] = useState("");
  const [danhSachMon, setDanhSachMon] = useState<any[]>([]);

  const themMon = () => {
    if (!maMon || !tenMon) return;

    setDanhSachMon([
      ...danhSachMon,
      {
        key: danhSachMon.length,
        maMon,
        tenMon,
        tinChi
      }
    ]);

    setMaMon("");
    setTenMon("");
    setTinChi("");
  };

  // ===== CÂU HỎI =====
  const [maCauHoi, setMaCauHoi] = useState("");
  const [monHoc, setMonHoc] = useState<string | undefined>();
  const [khoi, setKhoi] = useState("");
  const [mucDo, setMucDo] = useState("");
  const [noiDung, setNoiDung] = useState("");
  const [danhSachCauHoi, setDanhSachCauHoi] = useState<any[]>([]);

  const themCauHoi = () => {
    if (!maCauHoi || !noiDung) return;

    setDanhSachCauHoi([
      ...danhSachCauHoi,
      {
        key: danhSachCauHoi.length,
        maCauHoi,
        monHoc,
        khoi,
        mucDo,
        noiDung
      }
    ]);

    setMaCauHoi("");
    setNoiDung("");
  };

  // ===== ĐỀ THI =====
  const [monDeThi, setMonDeThi] = useState<string | undefined>();
  const [soDe, setSoDe] = useState("");
  const [soTB, setSoTB] = useState("");
  const [soKho, setSoKho] = useState("");
  const [soRatKho, setSoRatKho] = useState("");

  const [deThi, setDeThi] = useState<any[]>([]);
  const [cauTrucDe, setCauTrucDe] = useState<any[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const suDungCauTruc = (ct: any) => {
    setMonDeThi(ct.monHoc);
    setSoDe(ct.de);
    setSoTB(ct.trungBinh);
    setSoKho(ct.kho);
    setSoRatKho(ct.ratKho);
  };

  const suaCauTruc = (index: number) => {
    const ct = cauTrucDe[index];

    setMonDeThi(ct.monHoc);
    setSoDe(ct.de);
    setSoTB(ct.trungBinh);
    setSoKho(ct.kho);
    setSoRatKho(ct.ratKho);

    setEditingIndex(index);
  };

  const luuSuaCauTruc = () => {

    if (editingIndex === null) return;

    const ds = [...cauTrucDe];

    ds[editingIndex] = {
      monHoc: monDeThi,
      de: soDe,
      trungBinh: soTB,
      kho: soKho,
      ratKho: soRatKho
    };

    setCauTrucDe(ds);

    setEditingIndex(null);

    message.success("Đã cập nhật cấu trúc đề");
  };

  const xoaCauTruc = (index: number) => {

    const ds = [...cauTrucDe];
    ds.splice(index, 1);

    setCauTrucDe(ds);
  };

  const taoDeThi = () => {

    const layCau = (mucDo: string, soLuong: number) => {

      const ds = danhSachCauHoi.filter(
        (c) => c.monHoc === monDeThi && c.mucDo === mucDo
      );

      if (ds.length < soLuong) {
        message.error("Không đủ câu hỏi mức " + mucDo);
        return null;
      }

      return ds.sort(() => 0.5 - Math.random()).slice(0, soLuong);
    };

    const de = layCau("Dễ", Number(soDe));
    const tb = layCau("Trung bình", Number(soTB));
    const kho = layCau("Khó", Number(soKho));
    const ratkho = layCau("Rất khó", Number(soRatKho));

    if (!de || !tb || !kho || !ratkho) return;

    const deMoi = [...de, ...tb, ...kho, ...ratkho];

    setDeThi(deMoi);

    const cauTruc = {
      monHoc: monDeThi,
      de: soDe,
      trungBinh: soTB,
      kho: soKho,
      ratKho: soRatKho
    };

    setCauTrucDe([...cauTrucDe, cauTruc]);
  };

  return (

    <Tabs defaultActiveKey="1">

      <TabPane tab="Khối kiến thức" key="1">

        <Input placeholder="Tên khối kiến thức" value={tenKhoi} onChange={(e) => setTenKhoi(e.target.value)} style={{ width: 200 }} />

        <Input placeholder="Tổng quan" value={tongQuan} onChange={(e) => setTongQuan(e.target.value)} style={{ width: 250, marginLeft: 10 }} />

        <Input placeholder="Chuyên sâu" value={chuyenSau} onChange={(e) => setChuyenSau(e.target.value)} style={{ width: 250, marginLeft: 10 }} />

        <Button onClick={themKhoi} style={{ marginLeft: 10 }}>Thêm</Button>

        <Table
          dataSource={danhSachKhoi}
          columns={[
            { title: "Khối kiến thức", dataIndex: "tenKhoi" },
            { title: "Tổng quan", dataIndex: "tongQuan" },
            { title: "Chuyên sâu", dataIndex: "chuyenSau" }
          ]}
          style={{ marginTop: 20 }}
        />

      </TabPane>

      <TabPane tab="Môn học" key="2">

        <Input placeholder="Mã môn" value={maMon} onChange={(e) => setMaMon(e.target.value)} style={{ width: 120 }} />

        <Input placeholder="Tên môn học" value={tenMon} onChange={(e) => setTenMon(e.target.value)} style={{ width: 200, marginLeft: 10 }} />

        <Input placeholder="Số tín chỉ" value={tinChi} onChange={(e) => setTinChi(e.target.value)} style={{ width: 120, marginLeft: 10 }} />

        <Button onClick={themMon} style={{ marginLeft: 10 }}>Thêm</Button>

        <Table
          dataSource={danhSachMon}
          columns={[
            { title: "Mã môn", dataIndex: "maMon" },
            { title: "Tên môn học", dataIndex: "tenMon" },
            { title: "Số tín chỉ", dataIndex: "tinChi" }
          ]}
          style={{ marginTop: 20 }}
        />

      </TabPane>

      <TabPane tab="Câu hỏi" key="3">

        <Input placeholder="Mã câu hỏi" value={maCauHoi} onChange={(e) => setMaCauHoi(e.target.value)} style={{ width: 120 }} />

        <Select placeholder="Môn học" style={{ width: 150, marginLeft: 10 }} value={monHoc} onChange={(v) => setMonHoc(undefined)}>
          {danhSachMon.map((m) => (
            <Option key={m.maMon} value={m.maMon}>
              {m.maMon} - {m.tenMon}
            </Option>
          ))}
        </Select>

        <Select placeholder="Khối kiến thức" style={{ width: 200, marginLeft: 10 }} onChange={(v) => setKhoi(v)}>
          {danhSachKhoi.map((k) => (
            <Option key={k.key} value={k.tenKhoi}>
              {k.tenKhoi}
            </Option>
          ))}
        </Select>

        <Select placeholder="Mức độ" style={{ width: 150, marginLeft: 10 }} onChange={(v) => setMucDo(v)}>
          <Option value="Dễ">Dễ</Option>
          <Option value="Trung bình">Trung bình</Option>
          <Option value="Khó">Khó</Option>
          <Option value="Rất khó">Rất khó</Option>
        </Select>

        <Input placeholder="Nội dung câu hỏi" value={noiDung} onChange={(e) => setNoiDung(e.target.value)} style={{ width: 300, marginLeft: 10 }} />

        <Button onClick={themCauHoi} style={{ marginLeft: 10 }}>Thêm</Button>

        <Table
          dataSource={danhSachCauHoi}
          columns={[
            { title: "Mã câu hỏi", dataIndex: "maCauHoi" },
            { title: "Môn học", dataIndex: "monHoc" },
            { title: "Khối kiến thức", dataIndex: "khoi" },
            { title: "Mức độ", dataIndex: "mucDo" },
            { title: "Nội dung câu hỏi", dataIndex: "noiDung" }
          ]}
          style={{ marginTop: 20 }}
        />

      </TabPane>

      <TabPane tab="Đề thi" key="4">

        <Select placeholder="Chọn môn học" style={{ width: 200 }} value={monDeThi} onChange={(v) => setMonDeThi(undefined)}>
          {danhSachMon.map((m) => (
            <Option key={m.maMon} value={m.maMon}>
              {m.maMon} - {m.tenMon}
            </Option>
          ))}
        </Select>

        <Input placeholder="Số câu dễ" style={{ width: 120, marginLeft: 10 }} value={soDe} onChange={(e) => setSoDe(e.target.value)} />

        <Input placeholder="Số câu trung bình" style={{ width: 150, marginLeft: 10 }} value={soTB} onChange={(e) => setSoTB(e.target.value)} />

        <Input placeholder="Số câu khó" style={{ width: 120, marginLeft: 10 }} value={soKho} onChange={(e) => setSoKho(e.target.value)} />

        <Input placeholder="Số câu rất khó" style={{ width: 150, marginLeft: 10 }} value={soRatKho} onChange={(e) => setSoRatKho(e.target.value)} />

        <Button type="primary" onClick={taoDeThi} style={{ marginLeft: 10 }}>
          Tạo đề thi
        </Button>

        <Button onClick={luuSuaCauTruc} style={{ marginLeft: 10 }}>
          Lưu sửa
        </Button>

        <h3 style={{ marginTop: 30 }}>Đề thi</h3>

        <Table
          dataSource={deThi}
          rowKey="maCauHoi"
          columns={[
            { title: "Mã câu hỏi", dataIndex: "maCauHoi" },
            { title: "Môn học", dataIndex: "monHoc" },
            { title: "Khối kiến thức", dataIndex: "khoi" },
            { title: "Mức độ", dataIndex: "mucDo" },
            { title: "Nội dung", dataIndex: "noiDung" }
          ]}
        />

        <h3 style={{ marginTop: 30 }}>Cấu trúc đề thi</h3>

        <Table
          dataSource={cauTrucDe}
          rowKey={(r, i) => i}
          columns={[
            { title: "Môn học", dataIndex: "monHoc" },
            { title: "Số câu dễ", dataIndex: "de" },
            { title: "Số câu trung bình", dataIndex: "trungBinh" },
            { title: "Số câu khó", dataIndex: "kho" },
            { title: "Số câu rất khó", dataIndex: "ratKho" },
            {
              title: "Thao tác",
              render: (_: any, record: any, index: number) => (
                <>
                  <Button size="small" onClick={() => suDungCauTruc(record)}>
                    Sử dụng
                  </Button>

                  <Button size="small" style={{ marginLeft: 5 }} onClick={() => suaCauTruc(index)}>
                    Sửa
                  </Button>

                  <Button danger size="small" style={{ marginLeft: 5 }} onClick={() => xoaCauTruc(index)}>
                    Xoá
                  </Button>
                </>
              )
            }
          ]}
        />

      </TabPane>

    </Tabs>
  );
}
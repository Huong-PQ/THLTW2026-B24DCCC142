// Types cho module Quản lý văn bằng

export interface ISoVanBang {
	id: string;
	nam: number;
	soHieuBatDau: string; // Số hiệu bắt đầu của sổ (VD: "SV2024")
	soVaoSoHienTai: number; // Số vào sổ hiện tại (tự động tăng)
	ngayTao: string;
	trangThai: 'active' | 'closed';
	moTa?: string;
}

export interface IQuyetDinhTotNghiep {
	id: string;
	soQD: string;
	ngayBanHanh: string;
	trichYeu: string; // Trích yếu quyết định
	soVanBangId: string;
	soLuotTraCuu: number;
	ngayTao: string;
}

export interface ICauHinhBieuMau {
	id: string;
	tenTruong: string;
	kieuDuLieu: 'String' | 'Number' | 'Date';
	batBuoc: boolean; // Bắt buộc nhập hay không
	thuTu: number; // Thứ tự hiển thị
	moTa?: string;
	ngayTao: string;
}

export interface IThongTinVanBang {
	id: string;
	soVaoSo: number; // Số vào sổ (tự động)
	soHieuVanBang: string; // Số hiệu văn bằng (tự động: soHieuBatDau + soVaoSo)
	maSinhVien: string;
	hoTen: string;
	ngaySinh: string;
	quyetDinhId: string;
	soVanBangId: string;
	thongTinBosung: Record<string, any>;
	ngayTao: string;
}

export interface ITraCuuVanBang {
	soHieuVanBang?: string;
	soVaoSo?: number;
	maSinhVien?: string;
	hoTen?: string;
	ngaySinh?: string;
}

export interface IThongKeVanBang {
	tongSoVanBang: number;
	tongSoQuyetDinh: number;
	tongSoSo: number;
	soVanBangTheoNam: Record<number, number>;
	soLuotTraCuuTheoQD: Record<string, number>;
}
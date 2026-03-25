import { ISoVanBang, IQuyetDinhTotNghiep, ICauHinhBieuMau, IThongTinVanBang } from './types';

// Mock data cho Sổ văn bằng
export const mockSoVanBangs: ISoVanBang[] = [
	{
		id: '1',
		nam: 2023,
		soHieuBatDau: 'SV2023',
		soVaoSoHienTai: 15,
		ngayTao: '2023-01-15T00:00:00.000Z',
		trangThai: 'closed',
		moTa: 'Sổ văn bằng năm 2023',
	},
	{
		id: '2',
		nam: 2024,
		soHieuBatDau: 'SV2024',
		soVaoSoHienTai: 8,
		ngayTao: '2024-01-10T00:00:00.000Z',
		trangThai: 'active',
		moTa: 'Sổ văn bằng năm 2024',
	},
];

// Mock data cho Quyết định tốt nghiệp
export const mockQuyetDinhs: IQuyetDinhTotNghiep[] = [
	{
		id: '1',
		soQD: '123/QĐ-ĐHBK',
		ngayBanHanh: '2024-01-15',
		trichYeu: 'Quyết định công nhận tốt nghiệp đợt 1 năm 2024',
		soVanBangId: '2',
		soLuotTraCuu: 5,
		ngayTao: '2024-01-15T00:00:00.000Z',
	},
	{
		id: '2',
		soQD: '456/QĐ-ĐHBK',
		ngayBanHanh: '2024-06-20',
		trichYeu: 'Quyết định công nhận tốt nghiệp đợt 2 năm 2024',
		soVanBangId: '2',
		soLuotTraCuu: 3,
		ngayTao: '2024-06-20T00:00:00.000Z',
	},
	{
		id: '3',
		soQD: '789/QĐ-ĐHBK',
		ngayBanHanh: '2024-09-15',
		trichYeu: 'Quyết định công nhận tốt nghiệp đợt 3 năm 2024',
		soVanBangId: '2',
		soLuotTraCuu: 2,
		ngayTao: '2024-09-15T00:00:00.000Z',
	},
];

// Mock data cho Cấu hình biểu mẫu
export const mockCauHinhs: ICauHinhBieuMau[] = [
	{
		id: '1',
		tenTruong: 'Dân tộc',
		kieuDuLieu: 'String',
		batBuoc: true,
		thuTu: 1,
		moTa: 'Dân tộc của sinh viên',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '2',
		tenTruong: 'Nơi sinh',
		kieuDuLieu: 'String',
		batBuoc: true,
		thuTu: 2,
		moTa: 'Nơi sinh của sinh viên',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '3',
		tenTruong: 'Điểm trung bình',
		kieuDuLieu: 'Number',
		batBuoc: true,
		thuTu: 3,
		moTa: 'Điểm trung bình tích lũy',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '4',
		tenTruong: 'Xếp loại',
		kieuDuLieu: 'String',
		batBuoc: true,
		thuTu: 4,
		moTa: 'Xếp loại tốt nghiệp',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '5',
		tenTruong: 'Hệ đào tạo',
		kieuDuLieu: 'String',
		batBuoc: true,
		thuTu: 5,
		moTa: 'Hệ đào tạo (Chính quy, Liên thông...)',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '6',
		tenTruong: 'Ngành học',
		kieuDuLieu: 'String',
		batBuoc: true,
		thuTu: 6,
		moTa: 'Ngành học của sinh viên',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
	{
		id: '7',
		tenTruong: 'Ngày nhập học',
		kieuDuLieu: 'Date',
		batBuoc: false,
		thuTu: 7,
		moTa: 'Ngày nhập học',
		ngayTao: '2024-01-01T00:00:00.000Z',
	},
];

// Mock data cho Thông tin văn bằng
export const mockVanBangs: IThongTinVanBang[] = [
	{
		id: '1',
		soVaoSo: 1,
		soHieuVanBang: 'SV20240001',
		maSinhVien: 'B20DCCN001',
		hoTen: 'Nguyễn Văn An',
		ngaySinh: '2002-01-15',
		quyetDinhId: '1',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Hà Nội',
			'3': 3.45,
			'4': 'Khá',
			'5': 'Chính quy',
			'6': 'Công nghệ thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-01-20T00:00:00.000Z',
	},
	{
		id: '2',
		soVaoSo: 2,
		soHieuVanBang: 'SV20240002',
		maSinhVien: 'B20DCCN002',
		hoTen: 'Trần Thị Bình',
		ngaySinh: '2002-03-20',
		quyetDinhId: '1',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Hải Phòng',
			'3': 3.65,
			'4': 'Khá',
			'5': 'Chính quy',
			'6': 'Công nghệ thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-01-20T00:00:00.000Z',
	},
	{
		id: '3',
		soVaoSo: 3,
		soHieuVanBang: 'SV20240003',
		maSinhVien: 'B20DCAT003',
		hoTen: 'Lê Văn Cường',
		ngaySinh: '2002-05-10',
		quyetDinhId: '1',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Nam Định',
			'3': 3.85,
			'4': 'Giỏi',
			'5': 'Chính quy',
			'6': 'An toàn thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-01-20T00:00:00.000Z',
	},
	{
		id: '4',
		soVaoSo: 4,
		soHieuVanBang: 'SV20240004',
		maSinhVien: 'B20DCCN004',
		hoTen: 'Phạm Thị Dung',
		ngaySinh: '2002-07-25',
		quyetDinhId: '2',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Hà Nội',
			'3': 3.55,
			'4': 'Khá',
			'5': 'Chính quy',
			'6': 'Công nghệ thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-06-25T00:00:00.000Z',
	},
	{
		id: '5',
		soVaoSo: 5,
		soHieuVanBang: 'SV20240005',
		maSinhVien: 'B20DCAT005',
		hoTen: 'Hoàng Văn Em',
		ngaySinh: '2002-09-12',
		quyetDinhId: '2',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Thái Bình',
			'3': 3.75,
			'4': 'Khá',
			'5': 'Chính quy',
			'6': 'An toàn thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-06-25T00:00:00.000Z',
	},
	{
		id: '6',
		soVaoSo: 6,
		soHieuVanBang: 'SV20240006',
		maSinhVien: 'B20DCVT006',
		hoTen: 'Vũ Thị Phương',
		ngaySinh: '2002-11-08',
		quyetDinhId: '3',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Hà Nội',
			'3': 3.25,
			'4': 'Trung bình khá',
			'5': 'Chính quy',
			'6': 'Viễn thông',
			'7': '2020-09-01',
		},
		ngayTao: '2024-09-20T00:00:00.000Z',
	},
	{
		id: '7',
		soVaoSo: 7,
		soHieuVanBang: 'SV20240007',
		maSinhVien: 'B20DCCN007',
		hoTen: 'Đỗ Văn Giang',
		ngaySinh: '2002-12-30',
		quyetDinhId: '3',
		soVanBangId: '2',
		thongTinBosung: {
			'1': 'Kinh',
			'2': 'Nghệ An',
			'3': 3.95,
			'4': 'Giỏi',
			'5': 'Chính quy',
			'6': 'Công nghệ thông tin',
			'7': '2020-09-01',
		},
		ngayTao: '2024-09-20T00:00:00.000Z',
	},
];

// Function để seed mock data
export const seedMockData = () => {
	const STORAGE_KEYS = {
		soVanBang: 'vanbang_so_van_bang',
		quyetDinh: 'vanbang_quyet_dinh',
		cauHinh: 'vanbang_cau_hinh_bieu_mau',
		vanBang: 'vanbang_thong_tin_van_bang',
	};

	// Chỉ seed nếu chưa có data
	if (!localStorage.getItem(STORAGE_KEYS.soVanBang)) {
		localStorage.setItem(STORAGE_KEYS.soVanBang, JSON.stringify(mockSoVanBangs));
		console.log('✅ Seeded Sổ văn bằng mock data');
	}

	if (!localStorage.getItem(STORAGE_KEYS.quyetDinh)) {
		localStorage.setItem(STORAGE_KEYS.quyetDinh, JSON.stringify(mockQuyetDinhs));
		console.log('✅ Seeded Quyết định mock data');
	}

	if (!localStorage.getItem(STORAGE_KEYS.cauHinh)) {
		localStorage.setItem(STORAGE_KEYS.cauHinh, JSON.stringify(mockCauHinhs));
		console.log('✅ Seeded Cấu hình biểu mẫu mock data');
	}

	if (!localStorage.getItem(STORAGE_KEYS.vanBang)) {
		localStorage.setItem(STORAGE_KEYS.vanBang, JSON.stringify(mockVanBangs));
		console.log('✅ Seeded Thông tin văn bằng mock data');
	}
};

// Function để reset tất cả data
export const resetAllData = () => {
	const STORAGE_KEYS = {
		soVanBang: 'vanbang_so_van_bang',
		quyetDinh: 'vanbang_quyet_dinh',
		cauHinh: 'vanbang_cau_hinh_bieu_mau',
		vanBang: 'vanbang_thong_tin_van_bang',
	};

	Object.values(STORAGE_KEYS).forEach((key) => {
		localStorage.removeItem(key);
	});

	console.log('🗑️ Đã xóa tất cả data');
};

// Function để reload mock data (xóa và seed lại)
export const reloadMockData = () => {
	resetAllData();
	seedMockData();
	console.log('🔄 Đã reload mock data');
};
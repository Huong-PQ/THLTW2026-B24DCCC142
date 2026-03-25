import { IThongTinVanBang, ISoVanBang, ITraCuuVanBang } from './types';

export const thongTinVanBangService = {
	// Validate dữ liệu văn bằng
	validateVanBang: (data: Partial<IThongTinVanBang>): string[] => {
		const errors: string[] = [];

		if (!data.maSinhVien || data.maSinhVien.trim().length === 0) {
			errors.push('Mã sinh viên không được để trống');
		}

		if (!data.hoTen || data.hoTen.trim().length === 0) {
			errors.push('Họ tên không được để trống');
		}

		if (!data.ngaySinh) {
			errors.push('Ngày sinh không được để trống');
		}

		if (!data.quyetDinhId) {
			errors.push('Phải chọn quyết định tốt nghiệp');
		}

		if (!data.soVanBangId) {
			errors.push('Phải chọn sổ văn bằng');
		}

		return errors;
	},

	// Tạo số hiệu văn bằng
	generateSoHieuVanBang: (soVanBang: ISoVanBang, soVaoSo: number): string => {
		return `${soVanBang.soHieuBatDau}${soVaoSo.toString().padStart(4, '0')}`;
	},

	// Tìm kiếm văn bằng
	searchVanBang: (vanBangs: IThongTinVanBang[], params: ITraCuuVanBang): IThongTinVanBang[] => {
		return vanBangs.filter((vb) => {
			const matchSoHieu =
				!params.soHieuVanBang || vb.soHieuVanBang.toLowerCase().includes(params.soHieuVanBang.toLowerCase());
			const matchSoVaoSo = !params.soVaoSo || vb.soVaoSo === params.soVaoSo;
			const matchMaSV = !params.maSinhVien || vb.maSinhVien.toLowerCase().includes(params.maSinhVien.toLowerCase());
			const matchHoTen = !params.hoTen || vb.hoTen.toLowerCase().includes(params.hoTen.toLowerCase());
			const matchNgaySinh = !params.ngaySinh || vb.ngaySinh === params.ngaySinh;

			return matchSoHieu && matchSoVaoSo && matchMaSV && matchHoTen && matchNgaySinh;
		});
	},

	// Đếm số tham số tìm kiếm đã nhập
	countSearchParams: (params: ITraCuuVanBang): number => {
		let count = 0;
		if (params.soHieuVanBang) count++;
		if (params.soVaoSo) count++;
		if (params.maSinhVien) count++;
		if (params.hoTen) count++;
		if (params.ngaySinh) count++;
		return count;
	},

	// Lấy văn bằng theo quyết định
	getVanBangsByQuyetDinh: (vanBangs: IThongTinVanBang[], quyetDinhId: string): IThongTinVanBang[] => {
		return vanBangs.filter((vb) => vb.quyetDinhId === quyetDinhId);
	},

	// Lấy văn bằng theo sổ văn bằng
	getVanBangsBySoVanBang: (vanBangs: IThongTinVanBang[], soVanBangId: string): IThongTinVanBang[] => {
		return vanBangs.filter((vb) => vb.soVanBangId === soVanBangId);
	},
};
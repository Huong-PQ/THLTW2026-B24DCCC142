import { ISoVanBang } from './types';

export const soVanBangService = {
	// Kiểm tra xem năm đã có sổ văn bằng chưa
	hasBookForYear: (soVanBangs: ISoVanBang[], year: number): boolean => {
		return soVanBangs.some((so) => so.nam === year);
	},

	// Lấy sổ văn bằng đang active
	getActiveBook: (soVanBangs: ISoVanBang[]): ISoVanBang | null => {
		return soVanBangs.find((so) => so.trangThai === 'active') || null;
	},

	// Lấy sổ văn bằng theo năm
	getBookByYear: (soVanBangs: ISoVanBang[], year: number): ISoVanBang | null => {
		return soVanBangs.find((so) => so.nam === year) || null;
	},

	// Tạo số hiệu văn bằng mới
	generateSoHieuVanBang: (soVanBang: ISoVanBang): string => {
		return `${soVanBang.soHieuBatDau}${soVanBang.soVaoSoHienTai.toString().padStart(4, '0')}`;
	},

	// Tăng số vào sổ hiện tại
	incrementSoVaoSo: (soVanBang: ISoVanBang): ISoVanBang => {
		return {
			...soVanBang,
			soVaoSoHienTai: soVanBang.soVaoSoHienTai + 1,
		};
	},

	// Validate dữ liệu sổ văn bằng
	validateSoVanBang: (data: Partial<ISoVanBang>): string[] => {
		const errors: string[] = [];

		if (!data.nam || data.nam < 2000 || data.nam > new Date().getFullYear() + 5) {
			errors.push('Năm không hợp lệ');
		}

		if (!data.soHieuBatDau || data.soHieuBatDau.trim().length === 0) {
			errors.push('Số hiệu bắt đầu không được để trống');
		}

		if (data.soHieuBatDau && !/^[A-Z0-9]+$/.test(data.soHieuBatDau)) {
			errors.push('Số hiệu bắt đầu chỉ được chứa chữ hoa và số');
		}

		return errors;
	},

	// Đóng sổ văn bằng cũ khi tạo sổ mới
	closeOldBooks: (soVanBangs: ISoVanBang[]): ISoVanBang[] => {
		return soVanBangs.map((so) => ({
			...so,
			trangThai: 'closed' as const,
		}));
	},
};
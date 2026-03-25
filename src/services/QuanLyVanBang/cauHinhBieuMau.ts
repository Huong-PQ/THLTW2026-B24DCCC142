import { ICauHinhBieuMau } from './types';

export const cauHinhBieuMauService = {
	// Validate dữ liệu cấu hình
	validateCauHinh: (data: Partial<ICauHinhBieuMau>): string[] => {
		const errors: string[] = [];

		if (!data.tenTruong || data.tenTruong.trim().length === 0) {
			errors.push('Tên trường không được để trống');
		}

		if (!data.kieuDuLieu) {
			errors.push('Phải chọn kiểu dữ liệu');
		}

		if (!['String', 'Number', 'Date'].includes(data.kieuDuLieu || '')) {
			errors.push('Kiểu dữ liệu không hợp lệ');
		}

		return errors;
	},

	// Kiểm tra tên trường đã tồn tại chưa
	isTenTruongExists: (cauHinhs: ICauHinhBieuMau[], tenTruong: string, excludeId?: string): boolean => {
		return cauHinhs.some((ch) => ch.tenTruong.toLowerCase() === tenTruong.toLowerCase() && ch.id !== excludeId);
	},

	// Sắp xếp theo thứ tự
	sortByThuTu: (cauHinhs: ICauHinhBieuMau[]): ICauHinhBieuMau[] => {
		return [...cauHinhs].sort((a, b) => a.thuTu - b.thuTu);
	},

	// Cập nhật thứ tự sau khi xóa
	reorderAfterDelete: (cauHinhs: ICauHinhBieuMau[], deletedThuTu: number): ICauHinhBieuMau[] => {
		return cauHinhs.map((ch) => {
			if (ch.thuTu > deletedThuTu) {
				return { ...ch, thuTu: ch.thuTu - 1 };
			}
			return ch;
		});
	},

	// Lấy thứ tự tiếp theo
	getNextThuTu: (cauHinhs: ICauHinhBieuMau[]): number => {
		if (cauHinhs.length === 0) return 1;
		return Math.max(...cauHinhs.map((ch) => ch.thuTu)) + 1;
	},
};
import { IQuyetDinhTotNghiep } from './types';

export const quyetDinhService = {
	// Validate dữ liệu quyết định
	validateQuyetDinh: (data: Partial<IQuyetDinhTotNghiep>): string[] => {
		const errors: string[] = [];

		if (!data.soQD || data.soQD.trim().length === 0) {
			errors.push('Số quyết định không được để trống');
		}

		if (!data.ngayBanHanh) {
			errors.push('Ngày ban hành không được để trống');
		}

		if (!data.trichYeu || data.trichYeu.trim().length === 0) {
			errors.push('Trích yếu không được để trống');
		}

		if (!data.soVanBangId) {
			errors.push('Phải chọn sổ văn bằng');
		}

		return errors;
	},

	// Kiểm tra số quyết định đã tồn tại chưa
	isSoQDExists: (quyetDinhs: IQuyetDinhTotNghiep[], soQD: string, excludeId?: string): boolean => {
		return quyetDinhs.some((qd) => qd.soQD === soQD && qd.id !== excludeId);
	},

	// Lấy quyết định theo sổ văn bằng
	getQuyetDinhsBySoVanBang: (quyetDinhs: IQuyetDinhTotNghiep[], soVanBangId: string): IQuyetDinhTotNghiep[] => {
		return quyetDinhs.filter((qd) => qd.soVanBangId === soVanBangId);
	},

	// Tăng số lượt tra cứu
	incrementTraCuu: (quyetDinh: IQuyetDinhTotNghiep): IQuyetDinhTotNghiep => {
		return {
			...quyetDinh,
			soLuotTraCuu: quyetDinh.soLuotTraCuu + 1,
		};
	},

	// Sắp xếp quyết định theo ngày ban hành (mới nhất trước)
	sortByNgayBanHanh: (quyetDinhs: IQuyetDinhTotNghiep[]): IQuyetDinhTotNghiep[] => {
		return [...quyetDinhs].sort((a, b) => new Date(b.ngayBanHanh).getTime() - new Date(a.ngayBanHanh).getTime());
	},
};
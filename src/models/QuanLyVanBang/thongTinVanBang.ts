import { useState, useCallback, useEffect } from 'react';
import { IThongTinVanBang } from '@/services/QuanLyVanBang/types';
import { thongTinVanBangService } from '@/services/QuanLyVanBang/thongTinVanBang';

const STORAGE_KEY = 'vanbang_thong_tin_van_bang';

export default () => {
	const [vanBangs, setVanBangs] = useState<IThongTinVanBang[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		loadVanBangs();
	}, []);

	const loadVanBangs = useCallback(() => {
		try {
			const data = localStorage.getItem(STORAGE_KEY);
			if (data) {
				const parsed = JSON.parse(data);
				setVanBangs(parsed);
			}
		} catch (error) {
			console.error('Error loading van bang:', error);
		}
	}, []);

	const saveVanBangs = useCallback((data: IThongTinVanBang[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			setVanBangs(data);
		} catch (error) {
			console.error('Error saving van bang:', error);
		}
	}, []);

	const addVanBang = useCallback(
		(
			vanBangData: Omit<IThongTinVanBang, 'id' | 'ngayTao' | 'soVaoSo' | 'soHieuVanBang'>,
			soVanBang: any,
			soVaoSo: number,
		) => {
			setLoading(true);
			try {
				// Validate dữ liệu
				const errors = thongTinVanBangService.validateVanBang(vanBangData);
				if (errors.length > 0) {
					throw new Error(errors.join(', '));
				}

				// Tạo số hiệu văn bằng
				const soHieuVanBang = thongTinVanBangService.generateSoHieuVanBang(soVanBang, soVaoSo);

				const newVanBang: IThongTinVanBang = {
					id: Date.now().toString(),
					...vanBangData,
					soVaoSo,
					soHieuVanBang,
					ngayTao: new Date().toISOString(),
				};

				const newData = [...vanBangs, newVanBang];
				saveVanBangs(newData);
				return newVanBang;
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[vanBangs, saveVanBangs],
	);

	const updateVanBang = useCallback(
		(id: string, updates: Partial<IThongTinVanBang>) => {
			setLoading(true);
			try {
				const newData = vanBangs.map((vb) => (vb.id === id ? { ...vb, ...updates } : vb));
				saveVanBangs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[vanBangs, saveVanBangs],
	);

	const deleteVanBang = useCallback(
		(id: string) => {
			setLoading(true);
			try {
				const newData = vanBangs.filter((vb) => vb.id !== id);
				saveVanBangs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[vanBangs, saveVanBangs],
	);

	const getVanBangById = useCallback(
		(id: string): IThongTinVanBang | undefined => {
			return vanBangs.find((vb) => vb.id === id);
		},
		[vanBangs],
	);

	const searchVanBang = useCallback(
		(params: any): IThongTinVanBang[] => {
			return thongTinVanBangService.searchVanBang(vanBangs, params);
		},
		[vanBangs],
	);

	return {
		vanBangs,
		loading,
		loadVanBangs,
		addVanBang,
		updateVanBang,
		deleteVanBang,
		getVanBangById,
		searchVanBang,
	};
};
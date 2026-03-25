import { useState, useCallback, useEffect } from 'react';
import { ISoVanBang } from '@/services/QuanLyVanBang/types';
import { soVanBangService } from '@/services/QuanLyVanBang/soVanBang';

const STORAGE_KEY = 'vanbang_so_van_bang';

export default () => {
	const [soVanBangs, setSoVanBangs] = useState<ISoVanBang[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		loadSoVanBangs();
	}, []);

	const loadSoVanBangs = useCallback(() => {
		try {
			const data = localStorage.getItem(STORAGE_KEY);
			if (data) {
				const parsed = JSON.parse(data);
				setSoVanBangs(parsed);
			}
		} catch (error) {
			console.error('Error loading so van bang:', error);
		}
	}, []);

	const saveSoVanBangs = useCallback((data: ISoVanBang[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			setSoVanBangs(data);
		} catch (error) {
			console.error('Error saving so van bang:', error);
		}
	}, []);

	const addSoVanBang = useCallback(
		(soVanBangData: Omit<ISoVanBang, 'id' | 'ngayTao' | 'soVaoSoHienTai'>) => {
			setLoading(true);
			try {
				const errors = soVanBangService.validateSoVanBang(soVanBangData);
				if (errors.length > 0) {
					throw new Error(errors.join(', '));
				}

				// Kiểm tra năm đã tồn tại chưa
				if (soVanBangService.hasBookForYear(soVanBangs, soVanBangData.nam)) {
					throw new Error(`Năm ${soVanBangData.nam} đã có sổ văn bằng`);
				}

				// Đóng tất cả sổ cũ
				const updatedOldBooks = soVanBangService.closeOldBooks(soVanBangs);

				const newSoVanBang: ISoVanBang = {
					id: Date.now().toString(),
					...soVanBangData,
					soVaoSoHienTai: 1,
					ngayTao: new Date().toISOString(),
					trangThai: 'active',
				};

				const newData = [...updatedOldBooks, newSoVanBang];
				saveSoVanBangs(newData);
				return newSoVanBang;
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[soVanBangs, saveSoVanBangs],
	);

	const updateSoVanBang = useCallback(
		(id: string, updates: Partial<ISoVanBang>) => {
			setLoading(true);
			try {
				const newData = soVanBangs.map((so) => (so.id === id ? { ...so, ...updates } : so));
				saveSoVanBangs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[soVanBangs, saveSoVanBangs],
	);

	const deleteSoVanBang = useCallback(
		(id: string) => {
			setLoading(true);
			try {
				const newData = soVanBangs.filter((so) => so.id !== id);
				saveSoVanBangs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[soVanBangs, saveSoVanBangs],
	);

	const getSoVanBangById = useCallback(
		(id: string): ISoVanBang | undefined => {
			return soVanBangs.find((so) => so.id === id);
		},
		[soVanBangs],
	);
	const getActiveSoVanBang = useCallback((): ISoVanBang | null => {
		return soVanBangService.getActiveBook(soVanBangs);
	}, [soVanBangs]);

	const incrementSoVaoSo = useCallback(
		(soVanBangId: string) => {
			const soVanBang = getSoVanBangById(soVanBangId);
			if (soVanBang) {
				const updated = soVanBangService.incrementSoVaoSo(soVanBang);
				updateSoVanBang(soVanBangId, { soVaoSoHienTai: updated.soVaoSoHienTai });
				return updated.soVaoSoHienTai - 1; // Trả về số vào sổ đã sử dụng
			}
			return null;
		},
		[getSoVanBangById, updateSoVanBang],
	);

	return {
		soVanBangs,
		loading,
		loadSoVanBangs,
		addSoVanBang,
		updateSoVanBang,
		deleteSoVanBang,
		getSoVanBangById,
		getActiveSoVanBang,
		incrementSoVaoSo,
	};
};
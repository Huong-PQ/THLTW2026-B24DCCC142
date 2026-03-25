import { useState, useCallback, useEffect } from 'react';
import { ICauHinhBieuMau } from '@/services/QuanLyVanBang/types';
import { cauHinhBieuMauService } from '@/services/QuanLyVanBang/cauHinhBieuMau';

const STORAGE_KEY = 'vanbang_cau_hinh_bieu_mau';

export default () => {
	const [cauHinhs, setCauHinhs] = useState<ICauHinhBieuMau[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		loadCauHinhs();
	}, []);

	const loadCauHinhs = useCallback(() => {
		try {
			const data = localStorage.getItem(STORAGE_KEY);
			if (data) {
				const parsed = JSON.parse(data);
				setCauHinhs(cauHinhBieuMauService.sortByThuTu(parsed));
			}
		} catch (error) {
			console.error('Error loading cau hinh:', error);
		}
	}, []);

	const saveCauHinhs = useCallback((data: ICauHinhBieuMau[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			setCauHinhs(cauHinhBieuMauService.sortByThuTu(data));
		} catch (error) {
			console.error('Error saving cau hinh:', error);
		}
	}, []);

	const addCauHinh = useCallback(
		(cauHinhData: Omit<ICauHinhBieuMau, 'id' | 'ngayTao' | 'thuTu'>) => {
			setLoading(true);
			try {
				const errors = cauHinhBieuMauService.validateCauHinh(cauHinhData);
				if (errors.length > 0) {
					throw new Error(errors.join(', '));
				}

				if (cauHinhBieuMauService.isTenTruongExists(cauHinhs, cauHinhData.tenTruong)) {
					throw new Error(`Tên trường "${cauHinhData.tenTruong}" đã tồn tại`);
				}

				const newCauHinh: ICauHinhBieuMau = {
					id: Date.now().toString(),
					...cauHinhData,
					thuTu: cauHinhBieuMauService.getNextThuTu(cauHinhs),
					ngayTao: new Date().toISOString(),
				};

				const newData = [...cauHinhs, newCauHinh];
				saveCauHinhs(newData);
				return newCauHinh;
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[cauHinhs, saveCauHinhs],
	);

	const updateCauHinh = useCallback(
		(id: string, updates: Partial<ICauHinhBieuMau>) => {
			setLoading(true);
			try {
				const newData = cauHinhs.map((ch) => (ch.id === id ? { ...ch, ...updates } : ch));
				saveCauHinhs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[cauHinhs, saveCauHinhs],
	);

	const deleteCauHinh = useCallback(
		(id: string) => {
			setLoading(true);
			try {
				const deletedItem = cauHinhs.find((ch) => ch.id === id);
				if (!deletedItem) return;

				const filtered = cauHinhs.filter((ch) => ch.id !== id);
				const reordered = cauHinhBieuMauService.reorderAfterDelete(filtered, deletedItem.thuTu);
				saveCauHinhs(reordered);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[cauHinhs, saveCauHinhs],
	);

	const getCauHinhById = useCallback(
		(id: string): ICauHinhBieuMau | undefined => {
			return cauHinhs.find((ch) => ch.id === id);
		},
		[cauHinhs],
	);

	return {
		cauHinhs,
		loading,
		loadCauHinhs,
		addCauHinh,
		updateCauHinh,
		deleteCauHinh,
		getCauHinhById,
	};
};
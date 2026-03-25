import { useState, useCallback, useEffect } from 'react';
import { IQuyetDinhTotNghiep } from '@/services/QuanLyVanBang/types';
import { quyetDinhService } from '@/services/QuanLyVanBang/quyetDinh';

const STORAGE_KEY = 'vanbang_quyet_dinh';

export default () => {
	const [quyetDinhs, setQuyetDinhs] = useState<IQuyetDinhTotNghiep[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		loadQuyetDinhs();
	}, []);

	const loadQuyetDinhs = useCallback(() => {
		try {
			const data = localStorage.getItem(STORAGE_KEY);
			if (data) {
				const parsed = JSON.parse(data);
				setQuyetDinhs(parsed);
			}
		} catch (error) {
			console.error('Error loading quyet dinh:', error);
		}
	}, []);

	const saveQuyetDinhs = useCallback((data: IQuyetDinhTotNghiep[]) => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
			setQuyetDinhs(data);
		} catch (error) {
			console.error('Error saving quyet dinh:', error);
		}
	}, []);

	const addQuyetDinh = useCallback(
		(quyetDinhData: Omit<IQuyetDinhTotNghiep, 'id' | 'ngayTao' | 'soLuotTraCuu'>) => {
			setLoading(true);
			try {
				// Validate dữ liệu
				const errors = quyetDinhService.validateQuyetDinh(quyetDinhData);
				if (errors.length > 0) {
					throw new Error(errors.join(', '));
				}

				// Kiểm tra số QĐ đã tồn tại chưa
				if (quyetDinhService.isSoQDExists(quyetDinhs, quyetDinhData.soQD)) {
					throw new Error(`Số quyết định ${quyetDinhData.soQD} đã tồn tại`);
				}

				const newQuyetDinh: IQuyetDinhTotNghiep = {
					id: Date.now().toString(),
					...quyetDinhData,
					soLuotTraCuu: 0,
					ngayTao: new Date().toISOString(),
				};

				const newData = [...quyetDinhs, newQuyetDinh];
				saveQuyetDinhs(newData);
				return newQuyetDinh;
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[quyetDinhs, saveQuyetDinhs],
	);

	const updateQuyetDinh = useCallback(
		(id: string, updates: Partial<IQuyetDinhTotNghiep>) => {
			setLoading(true);
			try {
				const newData = quyetDinhs.map((qd) => (qd.id === id ? { ...qd, ...updates } : qd));
				saveQuyetDinhs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[quyetDinhs, saveQuyetDinhs],
	);

	const deleteQuyetDinh = useCallback(
		(id: string) => {
			setLoading(true);
			try {
				const newData = quyetDinhs.filter((qd) => qd.id !== id);
				saveQuyetDinhs(newData);
			} catch (error) {
				throw error;
			} finally {
				setLoading(false);
			}
		},
		[quyetDinhs, saveQuyetDinhs],
	);

	const getQuyetDinhById = useCallback(
		(id: string): IQuyetDinhTotNghiep | undefined => {
			return quyetDinhs.find((qd) => qd.id === id);
		},
		[quyetDinhs],
	);

	const incrementTraCuu = useCallback(
		(id: string) => {
			const quyetDinh = getQuyetDinhById(id);
			if (quyetDinh) {
				const updated = quyetDinhService.incrementTraCuu(quyetDinh);
				updateQuyetDinh(id, { soLuotTraCuu: updated.soLuotTraCuu });
			}
		},
		[getQuyetDinhById, updateQuyetDinh],
	);

	return {
		quyetDinhs,
		loading,
		loadQuyetDinhs,
		addQuyetDinh,
		updateQuyetDinh,
		deleteQuyetDinh,
		getQuyetDinhById,
		incrementTraCuu,
	};
};
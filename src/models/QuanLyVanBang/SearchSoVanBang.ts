import { useModel } from 'umi';
import { thongTinVanBangService } from '@/services/QuanLyVanBang/thongTinVanBang';

export default function useSearchSoVanBangModel() {
	const vanBangModel = useModel('QuanLyVanBang.thongTinVanBang');
	const quyetDinhModel = useModel('QuanLyVanBang.quyetDinh');

	const searchSoVanBang = (params: any) => {
		const result = vanBangModel.searchVanBang(params);

		// Ghi nhận lượt tra cứu cho các quyết định
		const quyetDinhIds = new Set(result.map((vb) => vb.quyetDinhId));
		quyetDinhIds.forEach((quyetDinhId) => {
			quyetDinhModel.incrementTraCuu(quyetDinhId);
		});

		return result;
	};

	return {
		data: vanBangModel.vanBangs,
		searchSoVanBang,
		quyetDinhs: quyetDinhModel.quyetDinhs,
	};
}
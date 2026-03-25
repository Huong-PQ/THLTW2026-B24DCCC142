import { useEffect } from 'react';
import { Tabs } from 'antd';
import { BookOutlined, FileTextOutlined, SettingOutlined, IdcardOutlined, SearchOutlined } from '@ant-design/icons';

import ManageSoVanBang from './components/ManageSoVanBang';
import ManageQuyetDinh from './components/ManageQuyetDinh';
import ManageCauHinhBieuMau from './components/ManageCauHinhBieuMau';
import ManageThongTinVanBang from './components/ManageThongTinVanBang';
import SearchSoVanBang from './components/SearchSoVanBang';
import { seedMockData } from '@/services/QuanLyVanBang/mockData';

import './styles.less';

const { TabPane } = Tabs;

export default function QuanLyVanBangPage() {
	useEffect(() => {
		seedMockData();
	}, []);

	return (
		<div className='quanlyvanbang-container'>
			<div className='quanlyvanbang-card'>
				<div className='page-header'>
					<div className='header-left'>
						<img src='/logo.png' alt='PTIT Logo' className='ptit-logo' />
						<div className='header-text'>
							<h1 className='page-title'>Hệ thống quản lý sổ văn bằng tốt nghiệp</h1>
							<p className='page-subtitle'>Học viện Công nghệ Bưu chính Viễn thông</p>
						</div>
					</div>
				</div>

				<Tabs defaultActiveKey='1' className='quanlyvanbang-tabs'>
					<TabPane
						key='1'
						tab={
							<span className='tab-label'>
								<BookOutlined />
								Sổ văn bằng
							</span>
						}
					>
						<ManageSoVanBang />
					</TabPane>

					<TabPane
						key='2'
						tab={
							<span className='tab-label'>
								<FileTextOutlined />
								Quyết định
							</span>
						}
					>
						<ManageQuyetDinh />
					</TabPane>

					<TabPane
						key='3'
						tab={
							<span className='tab-label'>
								<SettingOutlined />
								Cấu hình
							</span>
						}
					>
						<ManageCauHinhBieuMau />
					</TabPane>

					<TabPane
						key='4'
						tab={
							<span className='tab-label'>
								<IdcardOutlined />
								Văn bằng
							</span>
						}
					>
						<ManageThongTinVanBang />
					</TabPane>

					<TabPane
						key='5'
						tab={
							<span className='tab-label'>
								<SearchOutlined />
								Tra cứu
							</span>
						}
					>
						<SearchSoVanBang />
					</TabPane>
				</Tabs>
			</div>
		</div>
	);
}
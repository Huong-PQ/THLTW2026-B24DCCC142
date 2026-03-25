import { useState, useEffect } from 'react';
import { useModel } from 'umi';
import { Table, Button, Modal, Form, Input, DatePicker, Space, Tag, message, Select, InputNumber } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, IdcardOutlined, EyeOutlined } from '@ant-design/icons';
import moment from 'moment';

export default function ManageThongTinVanBang() {
	const vanBangModel = useModel('QuanLyVanBang.thongTinVanBang');
	const soVanBangModel = useModel('QuanLyVanBang.soVanBang');
	const quyetDinhModel = useModel('QuanLyVanBang.quyetDinh');
	const cauHinhModel = useModel('QuanLyVanBang.cauHinhBieuMau');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isDetailVisible, setIsDetailVisible] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [selectedVanBang, setSelectedVanBang] = useState<any>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		vanBangModel.loadVanBangs();
		soVanBangModel.loadSoVanBangs();
		quyetDinhModel.loadQuyetDinhs();
		cauHinhModel.loadCauHinhs();
	}, []);

	const handleOpenModal = (vanBang?: any) => {
		if (vanBang) {
			setIsEditing(true);
			setSelectedVanBang(vanBang);
			const formValues: any = {
				maSinhVien: vanBang.maSinhVien,
				hoTen: vanBang.hoTen,
				ngaySinh: moment(vanBang.ngaySinh),
				quyetDinhId: vanBang.quyetDinhId,
			};

			Object.keys(vanBang.thongTinBosung || {}).forEach((key) => {
				formValues[key] = vanBang.thongTinBosung[key];
			});

			form.setFieldsValue(formValues);
		} else {
			setIsEditing(false);
			setSelectedVanBang(null);
			form.resetFields();
		}
		setIsModalVisible(true);
	};

	const handleViewDetail = (vanBang: any) => {
		setSelectedVanBang(vanBang);
		setIsDetailVisible(true);
	};

	const handleSubmit = async (values: any) => {
		try {
			const activeSoVanBang = soVanBangModel.getActiveSoVanBang();
			if (!activeSoVanBang) {
				throw new Error('Không có sổ văn bằng đang hoạt động');
			}

			const { maSinhVien, hoTen, ngaySinh, quyetDinhId, ...thongTinBosung } = values;

			const processedThongTinBosung: any = {};
			Object.keys(thongTinBosung).forEach((key) => {
				const cauHinh = cauHinhModel.getCauHinhById(key);
				if (cauHinh?.kieuDuLieu === 'Date' && thongTinBosung[key]) {
					processedThongTinBosung[key] = thongTinBosung[key].format('YYYY-MM-DD');
				} else {
					processedThongTinBosung[key] = thongTinBosung[key];
				}
			});

			const vanBangData = {
				maSinhVien,
				hoTen,
				ngaySinh: ngaySinh.format('YYYY-MM-DD'),
				quyetDinhId,
				soVanBangId: activeSoVanBang.id,
				thongTinBosung: processedThongTinBosung,
			};

			if (isEditing && selectedVanBang) {
				await vanBangModel.updateVanBang(selectedVanBang.id, vanBangData);
				message.success('Cập nhật văn bằng thành công');
			} else {
				// Lấy số vào sổ mới và tăng
				const soVaoSo = soVanBangModel.incrementSoVaoSo(activeSoVanBang.id);
				if (soVaoSo === null) {
					throw new Error('Không thể tạo số vào sổ');
				}
				await vanBangModel.addVanBang(vanBangData, activeSoVanBang, soVaoSo);
				message.success('Thêm văn bằng thành công');
			}

			setIsModalVisible(false);
			form.resetFields();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	const handleDelete = (id: string) => {
		Modal.confirm({
			title: 'Xóa văn bằng',
			content: 'Bạn có chắc chắn muốn xóa văn bằng này? Hành động này không thể hoàn tác.',
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				try {
					vanBangModel.deleteVanBang(id);
					message.success('Xóa văn bằng thành công');
				} catch (error: any) {
					message.error(error.message || 'Có lỗi xảy ra');
				}
			},
		});
	};

	const renderDynamicFormItem = (cauHinh: any) => {
		const rules = cauHinh.batBuoc ? [{ required: true, message: `Vui lòng nhập ${cauHinh.tenTruong}` }] : [];

		switch (cauHinh.kieuDuLieu) {
			case 'Number':
				return (
					<Form.Item key={cauHinh.id} label={cauHinh.tenTruong} name={cauHinh.id} rules={rules}>
						<InputNumber placeholder={`Nhập ${cauHinh.tenTruong}`} style={{ width: '100%' }} />
					</Form.Item>
				);
			case 'Date':
				return (
					<Form.Item key={cauHinh.id} label={cauHinh.tenTruong} name={cauHinh.id} rules={rules}>
						<DatePicker placeholder={`Chọn ${cauHinh.tenTruong}`} style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
				);
			default:
				return (
					<Form.Item key={cauHinh.id} label={cauHinh.tenTruong} name={cauHinh.id} rules={rules}>
						<Input placeholder={`Nhập ${cauHinh.tenTruong}`} />
					</Form.Item>
				);
		}
	};

	const columns = [
		{
			title: 'Số vào sổ',
			dataIndex: 'soVaoSo',
			key: 'soVaoSo',
			width: 100,
			align: 'center' as const,
			render: (soVaoSo: number) => (
				<Tag color='blue' className='number-tag'>
					{soVaoSo}
				</Tag>
			),
		},
		{
			title: 'Số hiệu VB',
			dataIndex: 'soHieuVanBang',
			key: 'soHieuVanBang',
			width: 150,
			render: (soHieuVanBang: string) => <strong>{soHieuVanBang}</strong>,
		},
		{
			title: 'Mã SV',
			dataIndex: 'maSinhVien',
			key: 'maSinhVien',
			width: 120,
		},
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			key: 'hoTen',
			width: 200,
		},
		{
			title: 'Ngày sinh',
			dataIndex: 'ngaySinh',
			key: 'ngaySinh',
			width: 120,
			render: (ngaySinh: string) => moment(ngaySinh).format('DD/MM/YYYY'),
		},
		{
			title: 'Quyết định',
			dataIndex: 'quyetDinhId',
			key: 'quyetDinhId',
			width: 150,
			render: (quyetDinhId: string) => {
				const quyetDinh = quyetDinhModel.getQuyetDinhById(quyetDinhId);
				return quyetDinh ? quyetDinh.soQD : '-';
			},
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'ngayTao',
			key: 'ngayTao',
			width: 120,
			render: (ngayTao: string) => moment(ngayTao).format('DD/MM/YYYY'),
		},
		{
			title: 'Hành động',
			key: 'action',
			width: 180,
			align: 'center' as const,
			fixed: 'right' as const,
			render: (_: any, record: any) => (
				<Space size='small' className='action-buttons'>
					<Button type='link' icon={<EyeOutlined />} onClick={() => handleViewDetail(record)}>
						Xem
					</Button>
					<Button type='link' icon={<EditOutlined />} onClick={() => handleOpenModal(record)}>
						Sửa
					</Button>
					<Button type='text' danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<div className='card-section'>
			<div className='section-header'>
				<h3 className='section-title'>
					<IdcardOutlined /> Quản lý thông tin văn bằng
				</h3>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Thêm văn bằng
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={vanBangModel.vanBangs}
				rowKey='id'
				loading={vanBangModel.loading}
				scroll={{ x: 1200 }}
				pagination={{
					pageSize: 10,
					showSizeChanger: true,
					showTotal: (total) => `Tổng ${total} văn bằng`,
				}}
			/>

			<Modal
				title={isEditing ? 'Chỉnh sửa văn bằng' : 'Thêm văn bằng mới'}
				visible={isModalVisible}
				onOk={() => form.submit()}
				onCancel={() => setIsModalVisible(false)}
				width={700}
				confirmLoading={vanBangModel.loading}
			>
				<Form form={form} layout='vertical' onFinish={handleSubmit}>
					<Form.Item
						label='Mã sinh viên'
						name='maSinhVien'
						rules={[{ required: true, message: 'Vui lòng nhập mã sinh viên' }]}
					>
						<Input placeholder='Nhập mã sinh viên' />
					</Form.Item>

					<Form.Item label='Họ tên' name='hoTen' rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
						<Input placeholder='Nhập họ tên sinh viên' />
					</Form.Item>

					<Form.Item label='Ngày sinh' name='ngaySinh' rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}>
						<DatePicker placeholder='Chọn ngày sinh' style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>

					<Form.Item
						label='Quyết định tốt nghiệp'
						name='quyetDinhId'
						rules={[{ required: true, message: 'Vui lòng chọn quyết định' }]}
					>
						<Select placeholder='Chọn quyết định tốt nghiệp'>
							{quyetDinhModel.quyetDinhs.map((qd) => (
								<Select.Option key={qd.id} value={qd.id}>
									{qd.soQD} - {moment(qd.ngayBanHanh).format('DD/MM/YYYY')}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					{cauHinhModel.cauHinhs.map((cauHinh) => renderDynamicFormItem(cauHinh))}

					{!isEditing && (
						<div className='form-note'>
							<p>
								<strong>Lưu ý:</strong>
							</p>
							<ul>
								<li>Số vào sổ sẽ tự động tăng theo sổ văn bằng đang hoạt động</li>
								<li>Số hiệu văn bằng sẽ được tự động tạo</li>
							</ul>
						</div>
					)}
				</Form>
			</Modal>

			<Modal
				title='Chi tiết văn bằng'
				visible={isDetailVisible}
				onCancel={() => setIsDetailVisible(false)}
				footer={[
					<Button key='close' onClick={() => setIsDetailVisible(false)}>
						Đóng
					</Button>,
				]}
				width={700}
			>
				{selectedVanBang && (
					<div style={{ padding: '16px 0' }}>
						<div style={{ marginBottom: 16 }}>
							<strong>Số vào sổ:</strong> {selectedVanBang.soVaoSo}
						</div>
						<div style={{ marginBottom: 16 }}>
							<strong>Số hiệu văn bằng:</strong> {selectedVanBang.soHieuVanBang}
						</div>
						<div style={{ marginBottom: 16 }}>
							<strong>Mã sinh viên:</strong> {selectedVanBang.maSinhVien}
						</div>
						<div style={{ marginBottom: 16 }}>
							<strong>Họ tên:</strong> {selectedVanBang.hoTen}
						</div>
						<div style={{ marginBottom: 16 }}>
							<strong>Ngày sinh:</strong> {moment(selectedVanBang.ngaySinh).format('DD/MM/YYYY')}
						</div>
						<div style={{ marginBottom: 16 }}>
							<strong>Quyết định:</strong> {quyetDinhModel.getQuyetDinhById(selectedVanBang.quyetDinhId)?.soQD || '-'}
						</div>

						{Object.keys(selectedVanBang.thongTinBosung || {}).length > 0 && (
							<>
								<div style={{ marginTop: 24, marginBottom: 12, fontWeight: 'bold', fontSize: 16 }}>
									Thông tin bổ sung:
								</div>
								{Object.entries(selectedVanBang.thongTinBosung || {}).map(([key, value]: any) => {
									const cauHinh = cauHinhModel.getCauHinhById(key);
									return (
										<div key={key} style={{ marginBottom: 12 }}>
											<strong>{cauHinh?.tenTruong || key}:</strong> {value}
										</div>
									);
								})}
							</>
						)}
					</div>
				)}
			</Modal>
		</div>
	);
}
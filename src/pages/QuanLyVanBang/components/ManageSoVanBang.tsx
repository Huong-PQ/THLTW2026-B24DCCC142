import { useState, useEffect } from 'react';
import { useModel } from 'umi';
import { Table, Button, Modal, Form, Input, InputNumber, Space, Tag, message } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, BookOutlined } from '@ant-design/icons';

export default function ManageSoVanBang() {
	const soVanBangModel = useModel('QuanLyVanBang.soVanBang');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [selectedSoVanBang, setSelectedSoVanBang] = useState<any>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		soVanBangModel.loadSoVanBangs();
	}, []);

	const handleOpenModal = (soVanBang?: any) => {
		if (soVanBang) {
			setIsEditing(true);
			setSelectedSoVanBang(soVanBang);
			form.setFieldsValue({
				nam: soVanBang.nam,
				soHieuBatDau: soVanBang.soHieuBatDau,
				moTa: soVanBang.moTa,
			});
		} else {
			setIsEditing(false);
			setSelectedSoVanBang(null);
			form.resetFields();
			// Set năm mặc định là năm hiện tại
			form.setFieldsValue({
				nam: new Date().getFullYear(),
			});
		}
		setIsModalVisible(true);
	};

	const handleSubmit = async (values: any) => {
		try {
			const soVanBangData = {
				nam: values.nam,
				soHieuBatDau: values.soHieuBatDau.toUpperCase(),
				moTa: values.moTa,
				trangThai: 'active' as const,
			};

			if (isEditing && selectedSoVanBang) {
				await soVanBangModel.updateSoVanBang(selectedSoVanBang.id, soVanBangData);
				message.success('Cập nhật sổ văn bằng thành công');
			} else {
				await soVanBangModel.addSoVanBang(soVanBangData);
				message.success('Thêm sổ văn bằng thành công');
			}

			setIsModalVisible(false);
			form.resetFields();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	const handleDelete = (id: string) => {
		Modal.confirm({
			title: 'Xóa sổ văn bằng',
			content: 'Bạn có chắc chắn muốn xóa sổ văn bằng này? Hành động này không thể hoàn tác.',
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				try {
					soVanBangModel.deleteSoVanBang(id);
					message.success('Xóa sổ văn bằng thành công');
				} catch (error: any) {
					message.error(error.message || 'Có lỗi xảy ra');
				}
			},
		});
	};

	const columns = [
		{
			title: 'Năm',
			dataIndex: 'nam',
			key: 'nam',
			width: 100,
			align: 'center' as const,
			render: (nam: number) => <strong>{nam}</strong>,
		},
		{
			title: 'Số hiệu bắt đầu',
			dataIndex: 'soHieuBatDau',
			key: 'soHieuBatDau',
			width: 150,
		},
		{
			title: 'Số vào sổ hiện tại',
			dataIndex: 'soVaoSoHienTai',
			key: 'soVaoSoHienTai',
			width: 150,
			align: 'center' as const,
			render: (soVaoSo: number) => (
				<Tag color='blue' className='number-tag'>
					{soVaoSo}
				</Tag>
			),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			key: 'trangThai',
			width: 120,
			align: 'center' as const,
			render: (trangThai: string) => (
				<Tag color={trangThai === 'active' ? 'success' : 'default'} className={`status-tag ${trangThai}`}>
					{trangThai === 'active' ? 'Đang sử dụng' : 'Đã đóng'}
				</Tag>
			),
		},
		{
			title: 'Mô tả',
			dataIndex: 'moTa',
			key: 'moTa',
			ellipsis: true,
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'ngayTao',
			key: 'ngayTao',
			width: 120,
			render: (ngayTao: string) => new Date(ngayTao).toLocaleDateString('vi-VN'),
		},
		{
			title: 'Hành động',
			key: 'action',
			width: 150,
			align: 'center' as const,
			render: (_: any, record: any) => (
				<Space size='small' className='action-buttons'>
					<Button
						type='link'
						icon={<EditOutlined />}
						onClick={() => handleOpenModal(record)}
						disabled={record.trangThai === 'active'} // Không cho sửa sổ đang active
					>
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
					<BookOutlined /> Quản lý sổ văn bằng
				</h3>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Thêm sổ văn bằng
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={soVanBangModel.soVanBangs}
				rowKey='id'
				loading={soVanBangModel.loading}
				pagination={{
					pageSize: 10,
					showSizeChanger: true,
					showTotal: (total) => `Tổng ${total} sổ văn bằng`,
				}}
			/>

			<Modal
				title={isEditing ? 'Chỉnh sửa sổ văn bằng' : 'Thêm sổ văn bằng mới'}
				visible={isModalVisible}
				onOk={() => form.submit()}
				onCancel={() => setIsModalVisible(false)}
				width={600}
				confirmLoading={soVanBangModel.loading}
			>
				<Form form={form} layout='vertical' onFinish={handleSubmit}>
					<Form.Item
						label='Năm'
						name='nam'
						rules={[
							{ required: true, message: 'Vui lòng nhập năm' },
							{
								type: 'number',
								min: 2000,
								max: new Date().getFullYear() + 5,
								message: 'Năm không hợp lệ',
							},
						]}
					>
						<InputNumber
							placeholder='Nhập năm (VD: 2024)'
							style={{ width: '100%' }}
							disabled={isEditing} // Không cho sửa năm
						/>
					</Form.Item>

					<Form.Item
						label='Số hiệu bắt đầu'
						name='soHieuBatDau'
						rules={[
							{ required: true, message: 'Vui lòng nhập số hiệu bắt đầu' },
							{
								pattern: /^[A-Z0-9]+$/,
								message: 'Chỉ được chứa chữ hoa và số',
							},
						]}
					>
						<Input placeholder='Nhập số hiệu bắt đầu (VD: SV2024)' style={{ textTransform: 'uppercase' }} />
					</Form.Item>

					<Form.Item label='Mô tả' name='moTa'>
						<Input.TextArea placeholder='Nhập mô tả cho sổ văn bằng (tùy chọn)' rows={3} />
					</Form.Item>

					{!isEditing && (
						<div className='form-note'>
							<p>
								<strong>Lưu ý:</strong>
							</p>
							<ul>
								<li>Mỗi năm chỉ có thể tạo 1 sổ văn bằng</li>
								<li>Sổ mới sẽ tự động được đặt làm sổ đang sử dụng</li>
								<li>Số vào sổ sẽ bắt đầu từ 1 và tự động tăng dần</li>
							</ul>
						</div>
					)}
				</Form>
			</Modal>
		</div>
	);
}
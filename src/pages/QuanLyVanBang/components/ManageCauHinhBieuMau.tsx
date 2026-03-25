import { useState, useEffect } from 'react';
import { useModel } from 'umi';
import { Table, Button, Modal, Form, Input, Space, Tag, message, Select, Switch } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, SettingOutlined } from '@ant-design/icons';

export default function ManageCauHinhBieuMau() {
	const cauHinhModel = useModel('QuanLyVanBang.cauHinhBieuMau');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [selectedCauHinh, setSelectedCauHinh] = useState<any>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		cauHinhModel.loadCauHinhs();
	}, []);

	const handleOpenModal = (cauHinh?: any) => {
		if (cauHinh) {
			setIsEditing(true);
			setSelectedCauHinh(cauHinh);
			form.setFieldsValue({
				tenTruong: cauHinh.tenTruong,
				kieuDuLieu: cauHinh.kieuDuLieu,
				batBuoc: cauHinh.batBuoc,
				moTa: cauHinh.moTa,
			});
		} else {
			setIsEditing(false);
			setSelectedCauHinh(null);
			form.resetFields();
			form.setFieldsValue({ batBuoc: false });
		}
		setIsModalVisible(true);
	};

	const handleSubmit = async (values: any) => {
		try {
			const cauHinhData = {
				tenTruong: values.tenTruong,
				kieuDuLieu: values.kieuDuLieu,
				batBuoc: values.batBuoc || false,
				moTa: values.moTa,
			};

			if (isEditing && selectedCauHinh) {
				await cauHinhModel.updateCauHinh(selectedCauHinh.id, cauHinhData);
				message.success('Cập nhật cấu hình thành công');
			} else {
				await cauHinhModel.addCauHinh(cauHinhData);
				message.success('Thêm cấu hình thành công');
			}

			setIsModalVisible(false);
			form.resetFields();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	const handleDelete = (id: string) => {
		Modal.confirm({
			title: 'Xóa trường thông tin',
			content: 'Bạn có chắc chắn muốn xóa trường thông tin này? Hành động này không thể hoàn tác.',
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				try {
					cauHinhModel.deleteCauHinh(id);
					message.success('Xóa cấu hình thành công');
				} catch (error: any) {
					message.error(error.message || 'Có lỗi xảy ra');
				}
			},
		});
	};

	const getKieuDuLieuColor = (kieuDuLieu: string) => {
		switch (kieuDuLieu) {
			case 'String':
				return 'blue';
			case 'Number':
				return 'green';
			case 'Date':
				return 'orange';
			default:
				return 'default';
		}
	};

	const columns = [
		{
			title: 'STT',
			dataIndex: 'thuTu',
			key: 'thuTu',
			width: 80,
			align: 'center' as const,
			render: (thuTu: number) => <strong>{thuTu}</strong>,
		},
		{
			title: 'Tên trường',
			dataIndex: 'tenTruong',
			key: 'tenTruong',
			width: 200,
			render: (tenTruong: string) => <strong>{tenTruong}</strong>,
		},
		{
			title: 'Kiểu dữ liệu',
			dataIndex: 'kieuDuLieu',
			key: 'kieuDuLieu',
			width: 150,
			align: 'center' as const,
			render: (kieuDuLieu: string) => (
				<Tag color={getKieuDuLieuColor(kieuDuLieu)} className='number-tag'>
					{kieuDuLieu}
				</Tag>
			),
		},
		{
			title: 'Bắt buộc',
			dataIndex: 'batBuoc',
			key: 'batBuoc',
			width: 120,
			align: 'center' as const,
			render: (batBuoc: boolean) => <Tag color={batBuoc ? 'red' : 'default'}>{batBuoc ? 'Có' : 'Không'}</Tag>,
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
					<SettingOutlined /> Cấu hình biểu mẫu phụ lục văn bằng
				</h3>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Thêm trường thông tin
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={cauHinhModel.cauHinhs}
				rowKey='id'
				loading={cauHinhModel.loading}
				pagination={{
					pageSize: 10,
					showSizeChanger: true,
					showTotal: (total) => `Tổng ${total} trường thông tin`,
				}}
			/>

			<Modal
				title={isEditing ? 'Chỉnh sửa trường thông tin' : 'Thêm trường thông tin mới'}
				visible={isModalVisible}
				onOk={() => form.submit()}
				onCancel={() => setIsModalVisible(false)}
				width={600}
				confirmLoading={cauHinhModel.loading}
			>
				<Form form={form} layout='vertical' onFinish={handleSubmit}>
					<Form.Item
						label='Tên trường'
						name='tenTruong'
						rules={[{ required: true, message: 'Vui lòng nhập tên trường' }]}
					>
						<Input placeholder='Nhập tên trường (VD: Dân tộc, Nơi sinh, Điểm trung bình)' />
					</Form.Item>

					<Form.Item
						label='Kiểu dữ liệu'
						name='kieuDuLieu'
						rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu' }]}
					>
						<Select placeholder='Chọn kiểu dữ liệu'>
							<Select.Option value='String'>String (Chuỗi ký tự)</Select.Option>
							<Select.Option value='Number'>Number (Số)</Select.Option>
							<Select.Option value='Date'>Date (Ngày tháng)</Select.Option>
						</Select>
					</Form.Item>

					<Form.Item label='Bắt buộc nhập' name='batBuoc' valuePropName='checked'>
						<Switch />
					</Form.Item>

					<Form.Item label='Mô tả' name='moTa'>
						<Input.TextArea placeholder='Nhập mô tả cho trường thông tin (tùy chọn)' rows={3} />
					</Form.Item>

					{!isEditing && (
						<div className='form-note'>
							<p>
								<strong>Lưu ý:</strong>
							</p>
							<ul>
								<li>Các trường mặc định: Số vào sổ, Số hiệu văn bằng, Mã sinh viên, Họ tên, Ngày sinh</li>
								<li>Trường thông tin sẽ được hiển thị theo thứ tự thêm vào</li>
								<li>Kiểu dữ liệu sẽ xác định control nhập liệu khi thêm văn bằng</li>
							</ul>
						</div>
					)}
				</Form>
			</Modal>
		</div>
	);
}
import { useState, useEffect } from 'react';
import { useModel } from 'umi';
import { Table, Button, Modal, Form, Input, DatePicker, Space, Tag, message, Select } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, FileTextOutlined } from '@ant-design/icons';
import moment from 'moment';

export default function ManageQuyetDinh() {
	const quyetDinhModel = useModel('QuanLyVanBang.quyetDinh');
	const soVanBangModel = useModel('QuanLyVanBang.soVanBang');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [selectedQuyetDinh, setSelectedQuyetDinh] = useState<any>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		quyetDinhModel.loadQuyetDinhs();
		soVanBangModel.loadSoVanBangs();
	}, []);

	const handleOpenModal = (quyetDinh?: any) => {
		if (quyetDinh) {
			setIsEditing(true);
			setSelectedQuyetDinh(quyetDinh);
			form.setFieldsValue({
				soQD: quyetDinh.soQD,
				ngayBanHanh: moment(quyetDinh.ngayBanHanh),
				trichYeu: quyetDinh.trichYeu,
				soVanBangId: quyetDinh.soVanBangId,
			});
		} else {
			setIsEditing(false);
			setSelectedQuyetDinh(null);
			form.resetFields();
		}
		setIsModalVisible(true);
	};

	const handleSubmit = async (values: any) => {
		try {
			const quyetDinhData = {
				soQD: values.soQD,
				ngayBanHanh: values.ngayBanHanh.format('YYYY-MM-DD'),
				trichYeu: values.trichYeu,
				soVanBangId: values.soVanBangId,
			};

			if (isEditing && selectedQuyetDinh) {
				await quyetDinhModel.updateQuyetDinh(selectedQuyetDinh.id, quyetDinhData);
				message.success('Cập nhật quyết định thành công');
			} else {
				await quyetDinhModel.addQuyetDinh(quyetDinhData);
				message.success('Thêm quyết định thành công');
			}

			setIsModalVisible(false);
			form.resetFields();
		} catch (error: any) {
			message.error(error.message || 'Có lỗi xảy ra');
		}
	};

	const handleDelete = (id: string) => {
		Modal.confirm({
			title: 'Xóa quyết định',
			content: 'Bạn có chắc chắn muốn xóa quyết định này? Hành động này không thể hoàn tác.',
			okText: 'Xóa',
			cancelText: 'Hủy',
			okButtonProps: { danger: true },
			onOk() {
				try {
					quyetDinhModel.deleteQuyetDinh(id);
					message.success('Xóa quyết định thành công');
				} catch (error: any) {
					message.error(error.message || 'Có lỗi xảy ra');
				}
			},
		});
	};

	const columns = [
		{
			title: 'Số QĐ',
			dataIndex: 'soQD',
			key: 'soQD',
			width: 150,
			render: (soQD: string) => <strong>{soQD}</strong>,
		},
		{
			title: 'Ngày ban hành',
			dataIndex: 'ngayBanHanh',
			key: 'ngayBanHanh',
			width: 150,
			render: (ngayBanHanh: string) => moment(ngayBanHanh).format('DD/MM/YYYY'),
		},
		{
			title: 'Trích yếu',
			dataIndex: 'trichYeu',
			key: 'trichYeu',
			ellipsis: true,
		},
		{
			title: 'Sổ văn bằng',
			dataIndex: 'soVanBangId',
			key: 'soVanBangId',
			width: 150,
			render: (soVanBangId: string) => {
				const soVanBang = soVanBangModel.getSoVanBangById(soVanBangId);
				return soVanBang ? (
					<Tag color='blue' className='number-tag'>
						{soVanBang.nam}
					</Tag>
				) : (
					'-'
				);
			},
		},
		{
			title: 'Lượt tra cứu',
			dataIndex: 'soLuotTraCuu',
			key: 'soLuotTraCuu',
			width: 120,
			align: 'center' as const,
			render: (soLuotTraCuu: number) => (
				<Tag color='green' className='number-tag'>
					{soLuotTraCuu}
				</Tag>
			),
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
					<FileTextOutlined /> Quản lý quyết định tốt nghiệp
				</h3>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Thêm quyết định
				</Button>
			</div>

			<Table
				columns={columns}
				dataSource={quyetDinhModel.quyetDinhs}
				rowKey='id'
				loading={quyetDinhModel.loading}
				pagination={{
					pageSize: 10,
					showSizeChanger: true,
					showTotal: (total) => `Tổng ${total} quyết định`,
				}}
			/>

			<Modal
				title={isEditing ? 'Chỉnh sửa quyết định' : 'Thêm quyết định mới'}
				visible={isModalVisible}
				onOk={() => form.submit()}
				onCancel={() => setIsModalVisible(false)}
				width={600}
				confirmLoading={quyetDinhModel.loading}
			>
				<Form form={form} layout='vertical' onFinish={handleSubmit}>
					<Form.Item
						label='Số quyết định'
						name='soQD'
						rules={[{ required: true, message: 'Vui lòng nhập số quyết định' }]}
					>
						<Input placeholder='Nhập số quyết định (VD: 123/QĐ-ĐHBK)' />
					</Form.Item>

					<Form.Item
						label='Ngày ban hành'
						name='ngayBanHanh'
						rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành' }]}
					>
						<DatePicker placeholder='Chọn ngày ban hành' style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>

					<Form.Item label='Trích yếu' name='trichYeu' rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}>
						<Input.TextArea placeholder='Nhập trích yếu quyết định' rows={3} />
					</Form.Item>

					<Form.Item
						label='Sổ văn bằng'
						name='soVanBangId'
						rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
					>
						<Select placeholder='Chọn sổ văn bằng'>
							{soVanBangModel.soVanBangs.map((so) => (
								<Select.Option key={so.id} value={so.id}>
									Năm {so.nam} - {so.soHieuBatDau}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					{!isEditing && (
						<div className='form-note'>
							<p>
								<strong>Lưu ý:</strong>
							</p>
							<ul>
								<li>Mỗi quyết định tương ứng với một đợt tốt nghiệp</li>
								<li>Số lượt tra cứu sẽ được tự động ghi nhận khi người dùng tra cứu văn bằng</li>
							</ul>
						</div>
					)}
				</Form>
			</Modal>
		</div>
	);
}
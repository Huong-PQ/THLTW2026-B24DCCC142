import { useState } from 'react';
import { Form, Input, Button, Table, DatePicker, message } from 'antd';
import { useModel } from 'umi';

export default function SearchSoVanBang() {
	const { searchSoVanBang, quyetDinhs } = useModel('QuanLyVanBang.SearchSoVanBang');
	const [form] = Form.useForm();
	const [result, setResult] = useState<any[]>([]);

	const handleSearch = () => {
		const values = form.getFieldsValue();

		const filledFields = Object.values(values).filter((v) => v !== undefined && v !== '' && v !== null);

		if (filledFields.length < 2) {
			message.error('Vui lòng nhập ít nhất 2 trường!');
			return;
		}

		const params = {
			...values,
			ngaySinh: values.ngaySinh ? values.ngaySinh.format('YYYY-MM-DD') : undefined,
		};

		const res = searchSoVanBang(params);
		setResult(res);
	};

	const columns = [
		{ title: 'Số hiệu', dataIndex: 'soHieuVanBang' },
		{ title: 'Số vào sổ', dataIndex: 'soVaoSo' },
		{ title: 'MSV', dataIndex: 'maSinhVien' },
		{ title: 'Họ tên', dataIndex: 'hoTen' },
		{ title: 'Ngày sinh', dataIndex: 'ngaySinh' },
		{ title: 'Quyết định', dataIndex: 'quyetDinhId' },
	];

	return (
		<div>
			<Form form={form} layout='inline'>
				<Form.Item name='soHieuVanBang'>
					<Input placeholder='Số hiệu văn bằng' />
				</Form.Item>

				<Form.Item name='soVaoSo'>
					<Input placeholder='Số vào sổ' />
				</Form.Item>

				<Form.Item name='maSinhVien'>
					<Input placeholder='Mã sinh viên' />
				</Form.Item>

				<Form.Item name='hoTen'>
					<Input placeholder='Họ tên' />
				</Form.Item>

				<Form.Item name='ngaySinh'>
					<DatePicker placeholder='Ngày sinh' />
				</Form.Item>

				<Form.Item>
					<Button type='primary' onClick={handleSearch}>
						Tìm kiếm
					</Button>
				</Form.Item>
			</Form>

			<Table
				style={{ marginTop: 20 }}
				dataSource={result}
				columns={columns}
				rowKey='id'
				pagination={{ pageSize: 5 }}
				locale={{ emptyText: 'Không có dữ liệu' }}
			/>

			<div style={{ marginTop: 20 }}>
				<h3>Thống kê lượt tra cứu theo quyết định:</h3>
				{quyetDinhs.map((qd) => (
					<p key={qd.id}>
						{qd.soQD}: {qd.soLuotTraCuu} lượt
					</p>
				))}
			</div>
		</div>
	);
}
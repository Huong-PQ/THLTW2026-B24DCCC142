import { useEffect, useState } from 'react';
import { Table, Tag } from 'antd';

export default function LichHen() {
  const [list, setList] = useState<any[]>([]);
  const [listNV, setListNV] = useState<any[]>([]);
  const [listDV, setListDV] = useState<any[]>([]);

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem('lich') || '[]'));
    setListNV(JSON.parse(localStorage.getItem('nv') || '[]'));
    setListDV(JSON.parse(localStorage.getItem('dv') || '[]'));
  }, []);

  return (
    <Table
      rowKey="id"
      dataSource={list}
      columns={[
        {
          title: 'Nhân viên',
          dataIndex: 'employee_id',
          render: (id) => {
            const nv = listNV.find(
              (x) => Number(x.id) === Number(id)
            );
            return nv ? nv.name : 'Không rõ';
          },
        },
        {
          title: 'Dịch vụ',
          dataIndex: 'service_id',
          render: (id) => {
            const dv = listDV.find(
              (x) => Number(x.id) === Number(id)
            );
            return dv ? dv.name : 'Không rõ';
          },
        },
        {
          title: 'Ngày',
          dataIndex: 'date',
        },
        {
          title: 'Giờ',
          dataIndex: 'time',
        },
        {
          title: 'Trạng thái',
          dataIndex: 'status',
          render: (status) => <Tag>{status}</Tag>,
        },
        {
          title: 'Action',
          render: (_, record) => (
            <>
              <span
                style={{ color: 'green', cursor: 'pointer', marginRight: 8 }}
                onClick={() => {
                  const newList = list.map((item) =>
                    item.id === record.id
                      ? { ...item, status: 'Đã xác nhận' }
                      : item
                  );
                  setList(newList);
                  localStorage.setItem('lich', JSON.stringify(newList));
                }}
              >
                Xác nhận
              </span>

              <span
                style={{ color: 'blue', cursor: 'pointer', marginRight: 8 }}
                onClick={() => {
                  const newList = list.map((item) =>
                    item.id === record.id
                      ? { ...item, status: 'Hoàn thành' }
                      : item
                  );
                  setList(newList);
                  localStorage.setItem('lich', JSON.stringify(newList));
                }}
              >
                Hoàn thành
              </span>

              <span
                style={{ color: 'red', cursor: 'pointer' }}
                onClick={() => {
                  const newList = list.filter(
                    (item) => item.id !== record.id
                  );
                  setList(newList);
                  localStorage.setItem('lich', JSON.stringify(newList));
                }}
              >
                Hủy
              </span>
            </>
          ),
        },
      ]}
    />
  );
}
import React, { useState } from 'react';
import{ Table, Button, Modal, Form, Input, InputNumber, Popconfirm,message,Space} from 'antd';
import { render } from 'react-dom';
import title from '@/locales/vi-VN/global/title';
import button from '@/locales/vi-VN/global/button';

const Product = () => {
    const [list, setList] = useState([
        {id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10},
        { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
        { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },

        { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },

        { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 }
    ]);

    const [search, setSearch] = useState('');
    const [form] = Form.useForm();
    const [open, setOpen] = useState(false);
    const addProduct = (values: any)=>{
        setList([...list, {id:Date.now(),...values}]);
        message.success('Thêm thành công');
        setOpen(false);
        form.resetFields();
    };

    const deleteProduct = (id:number) => {
        setList(list.filter((item)=>item.id!==id));
        message.success('Đã xóa')
    };

    const Data = list.filter((item)=> item.name) ;


   const columns = [
    {
        title:'STT',
        render: (_:any,__:any, i : number) => i+1,
    },

    {
        title: 'Tên sản phẩm',
        dataIndex: 'name',
    },

    {
        title: 'Giá',
        dataIndex: 'price',
    },

    {
        title: 'Số lượng',
        dataIndex: 'quantity',
    },

    {
        title:'Thao tác'
        render: (_:any, record: any) =>(
            <Popconfirm
                title="Xóa sản phẩm?"
                onConfirm={()=>deleteProduct(record.id)}
            >
                <Button>Xóa</Button>
            </Popconfirm>
        ),
    },

   ];
   
   return(
    <>
        <Input
            placeholder='Tìm theo tên sản phẩm'
            onChange={(e)=>setSearch(e.target.value)}
        />
        <Button onClick={()=>setOpen(true)}>Thêm sản phẩm</Button>
        <Table rowKey="id" columns={columns} dataSource={data}></Table>
    </>
   )
}
import React, { useState, useEffect } from "react";
import {
  Table, Tabs, Tag, Button, Modal, Form, Input,
  Select, InputNumber, Statistic, Card, message
} from "antd";
import type { ColumnsType } from "antd/es/table";

const { TabPane } = Tabs;


interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  products: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
}


const initialProducts: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
  { id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
  { id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

export default function Product() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [open, setOpen] = useState<boolean>(false);
  const [form] = Form.useForm();

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);


  const productColumns: ColumnsType<Product> = [
    {
      title: "STT",
      render: (_: any, __: Product, index: number) => index + 1
    },
    { title: "Tên", dataIndex: "name" },
    { title: "Danh mục", dataIndex: "category" },
    {
      title: "Giá",
      render: (_: any, r: Product) => r.price.toLocaleString()
    },
    { title: "Tồn kho", dataIndex: "quantity" },
    {
      title: "Trạng thái",
      render: (_: any, r: Product) => {
        if (r.quantity === 0) return <Tag color="red">Hết hàng</Tag>;
        if (r.quantity <= 10) return <Tag color="orange">Sắp hết</Tag>;
        return <Tag color="green">Còn hàng</Tag>;
      }
    }
  ];

  const handleCreateOrder = (values: any) => {
    const selected: OrderItem[] = values.products.map((id: number) => {
      const p = products.find(x => x.id === id)!;
      return {
        productId: p.id,
        productName: p.name,
        quantity: values[`qty_${p.id}`],
        price: p.price
      };
    });

    for (let item of selected) {
      const p = products.find(x => x.id === item.productId)!;
      if (item.quantity > p.quantity) {
        message.error("Số lượng vượt tồn kho!");
        return;
      }
    }

    const total = selected.reduce(
      (s, i) => s + i.price * i.quantity,
      0
    );

    const newOrder: Order = {
      id: "DH" + Date.now(),
      customerName: values.customerName,
      phone: values.phone,
      address: values.address,
      products: selected,
      totalAmount: total,
      status: "Chờ xử lý",
      createdAt: new Date().toLocaleDateString()
    };

    setOrders([...orders, newOrder]);
    form.resetFields();
    setOpen(false);
  };


  const updateStatus = (order: Order, status: string) => {
    if (order.status === status) return;

    let newProducts = [...products];

    if (status === "Hoàn thành") {
      order.products.forEach(item => {
        newProducts = newProducts.map(p =>
          p.id === item.productId
            ? { ...p, quantity: p.quantity - item.quantity }
            : p
        );
      });
    }

    if (status === "Đã hủy") {
      order.products.forEach(item => {
        newProducts = newProducts.map(p =>
          p.id === item.productId
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        );
      });
    }

    setProducts(newProducts);
    setOrders(orders.map(o =>
      o.id === order.id ? { ...o, status } : o
    ));
  };


  const orderColumns: ColumnsType<Order> = [
    { title: "Mã", dataIndex: "id" },
    { title: "Khách", dataIndex: "customerName" },
    {
      title: "Sản phẩm",
      render: (_: any, r: Order) => r.products.length
    },
    {
      title: "Tổng tiền",
      render: (_: any, r: Order) => r.totalAmount.toLocaleString()
    },
    {
      title: "Trạng thái",
      render: (_: any, r: Order) => (
        <Select value={r.status} onChange={v => updateStatus(r, v)}>
          <Select.Option value="Chờ xử lý">Chờ xử lý</Select.Option>
          <Select.Option value="Đang giao">Đang giao</Select.Option>
          <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
          <Select.Option value="Đã hủy">Đã hủy</Select.Option>
        </Select>
      )
    },
    { title: "Ngày", dataIndex: "createdAt" }
  ];


  const revenue = orders
    .filter(o => o.status === "Hoàn thành")
    .reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div style={{ padding: 20 }}>
      <Card style={{ marginBottom: 20 }}>
        <Statistic title="Tổng sản phẩm" value={products.length} />
        <Statistic title="Tổng đơn" value={orders.length} />
        <Statistic title="Doanh thu" value={revenue} />
      </Card>

      <Tabs>
        <TabPane tab="Sản phẩm" key="1">
          <Table
            columns={productColumns}
            dataSource={products}
            rowKey="id"
            pagination={{ pageSize: 5 }}
          />
        </TabPane>

        <TabPane tab="Đơn hàng" key="2">
          <Button type="primary" onClick={() => setOpen(true)}>
            Tạo đơn
          </Button>

          <Table
            columns={orderColumns}
            dataSource={orders}
            rowKey="id"
            style={{ marginTop: 20 }}
          />
        </TabPane>
      </Tabs>

      <Modal visible={open} onCancel={() => setOpen(false)} onOk={form.submit}>
        <Form form={form} onFinish={handleCreateOrder} layout="vertical">
          <Form.Item name="customerName" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="SĐT"
            rules={[
              { required: true },
              { pattern: /^[0-9]{10,11}$/, message: "Sai định dạng" }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="products" label="Sản phẩm" rules={[{ required: true }]}>
            <Select mode="multiple">
              {products.map(p => (
                <Select.Option key={p.id} value={p.id}>
                  {p.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          {form.getFieldValue("products")?.map((id: number) => {
            const p = products.find(x => x.id === id)!;
            return (
              <Form.Item
                key={id}
                name={`qty_${id}`}
                label={`Số lượng - ${p.name}`}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} max={p.quantity} />
              </Form.Item>
            );
          })}
        </Form>
      </Modal>
    </div>
  );
}

// mock/destinations.ts
import { Request, Response } from 'express';

const destinationsData = [
  {
    id: 1,
    name: 'Vịnh Hạ Long',
    type: 'biển',
    location: 'Quảng Ninh',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    description: 'Di sản thiên nhiên thế giới với hàng nghìn hòn đảo đá vôi kỳ vĩ. Thích hợp cho các chuyến đi du thuyền nghỉ dưỡng.',
    visitDuration: '2 ngày 1 đêm', // Thời gian tham quan
    costs: {
      food: 1000000,      // Mức chi ăn uống
      lodging: 1500000,   // Mức chi lưu trú
      transport: 500000,  // Di chuyển nội bộ/vé tàu
    },
    // Tổng chi phí (Dùng cho filter trang chủ)
    price: 3000000, 
  },
  {
    id: 2,
    name: 'Thị trấn Sapa',
    type: 'núi',
    location: 'Lào Cai',
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1549880181-56a44cf4a9a5?auto=format&fit=crop&w=800&q=80',
    description: 'Thành phố trong sương với cảnh quan ruộng bậc thang tuyệt đẹp và nét văn hóa độc đáo của đồng bào dân tộc thiểu số.',
    visitDuration: '3 ngày 2 đêm',
    costs: {
      food: 800000,
      lodging: 1200000,
      transport: 400000,
    },
    price: 2400000,
  },
  {
    id: 3,
    name: 'Phố cổ Hội An',
    type: 'thành phố',
    location: 'Quảng Nam',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=800&q=80',
    description: 'Nét đẹp cổ kính với những dãy nhà ngói nâu, tường vàng và con sông Hoài thơ mộng lung linh ánh đèn lồng.',
    visitDuration: '2 ngày 1 đêm',
    costs: {
      food: 600000,
      lodging: 800000,
      transport: 200000,
    },
    price: 1600000,
  },
  {
    id: 4,
    name: 'Thành phố Đà Lạt',
    type: 'núi',
    location: 'Lâm Đồng',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1583417657208-c8b4b73b5df5?auto=format&fit=crop&w=800&q=80',
    description: 'Khí hậu ôn hòa quanh năm, cảnh quan thơ mộng với nhiều góc check-in mang đậm phong cách kiến trúc Pháp và Hàn Quốc.',
    visitDuration: '3 ngày 2 đêm',
    costs: {
      food: 900000,
      lodging: 1000000,
      transport: 600000, // Thuê xe máy đi các điểm
    },
    price: 2500000,
  },
  {
    id: 5,
    name: 'Đảo Ngọc Phú Quốc',
    type: 'biển',
    location: 'Kiên Giang',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1596716186411-cf06fc1a3299?auto=format&fit=crop&w=800&q=80',
    description: 'Thiên đường nghỉ dưỡng với những bãi biển cát trắng trải dài, nước trong vắt và các khu vui chơi giải trí đẳng cấp.',
    visitDuration: '4 ngày 3 đêm',
    costs: {
      food: 2000000,
      lodging: 3000000,
      transport: 1000000,
    },
    price: 6000000,
  },
  {
    id: 6,
    name: 'Thành phố Đà Nẵng',
    type: 'thành phố',
    location: 'Đà Nẵng',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1559592413-7cea4ee85f40?auto=format&fit=crop&w=800&q=80',
    description: 'Thành phố đáng sống nhất Việt Nam, kết hợp hài hòa giữa nhịp sống đô thị hiện đại và thiên nhiên biển núi hữu tình.',
    visitDuration: '3 ngày 2 đêm',
    costs: {
      food: 1200000,
      lodging: 1500000,
      transport: 800000,
    },
    price: 3500000,
  }
];

export default {
  // Trả về danh sách điểm đến
  'GET /api/destinations': (req: Request, res: Response) => {
    res.status(200).json(destinationsData);
  },

  // Chi tiết 1 điểm đến (Dùng khi ấn vào xem chi tiết hoặc sửa ở Admin)
  'GET /api/destinations/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const destination = destinationsData.find((item) => item.id === Number(id));
    if (destination) {
      res.status(200).json(destination);
    } else {
      res.status(404).json({ message: 'Không tìm thấy địa điểm' });
    }
  },

  // Mock API Thêm mới điểm đến (Trang Admin)
  'POST /api/destinations': (req: Request, res: Response) => {
    const body = req.body;
    const newDestination = {
      id: destinationsData.length + 1,
      ...body,
      // Tự động tính tổng price nếu admin chỉ nhập chi tiết
      price: (body.costs?.food || 0) + (body.costs?.lodging || 0) + (body.costs?.transport || 0)
    };
    // Trong mock thì không lưu thẳng vào biến được vĩnh viễn, nhưng trả về để UI biết là thành công
    res.status(201).json({ success: true, data: newDestination, message: 'Thêm điểm đến thành công' });
  },

  // Mock API Cập nhật điểm đến (Trang Admin)
  'PUT /api/destinations/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const body = req.body;
    res.status(200).json({ success: true, message: `Đã cập nhật điểm đến có id: ${id}`, data: body });
  },

  // Mock API Xóa điểm đến (Trang Admin)
  'DELETE /api/destinations/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    res.status(200).json({ success: true, message: `Đã xóa điểm đến có id: ${id}` });
  },
  
  // Mock API Thống kê cho trang Admin Dashboard
  'GET /api/admin/statistics': (req: Request, res: Response) => {
    res.status(200).json({
      totalTripsCreated: 145, // Số lượt lịch trình được tạo theo tháng
      totalRevenue: 250000000, // Số tiền thu về (Giả lập)
      popularDestinations: [
        { name: 'Đảo Ngọc Phú Quốc', count: 42 },
        { name: 'Thành phố Đà Lạt', count: 35 },
        { name: 'Thành phố Đà Nẵng', count: 28 }
      ],
      budgetBreakdown: [ // Thống kê số tiền theo từng hạng mục
        { category: 'Ăn uống', amount: 80000000 },
        { category: 'Lưu trú', amount: 120000000 },
        { category: 'Di chuyển', amount: 50000000 }
      ]
    });
  }
};
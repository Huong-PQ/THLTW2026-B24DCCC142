import route from "mock/route";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
    path: '/doan-so',
    name: 'Bài 1 - Trò chơi đoán số',
    component: '@/pages/DoanSo',
  },
  {
    path: '/theo-doi-hoc-tap',
    name: 'Bài 2 - Theo dõi tiến độ học tập',
    component: '@/pages/TheoDoiHocTap',
  },

  	// Bài thực hành 2
	{
		path: '/bai1',
		name: 'Bài 1 - Oẳn Tù Tì',
		component: './TroChoiOanTuTi',
	},
	{
		path: '/bai2',
		name: 'Bài 2 - Ngân hàng câu hỏi',
		component: './NganHangCauHoi',
	},
	// Bài th3
	{
  path: '/th03',
  name: 'TH03',
  routes: [
    { path: 'nhan-vien', name: 'Nhân viên', component: '@/pages/TH03/NhanVien' },
    { path: 'dich-vu', name: 'Dịch vụ', component: '@/pages/TH03/DichVu' },
    { path: 'dat-lich', name: 'Đặt lịch', component: '@/pages/TH03/LichHen/dat_lich' },
	{ path: 'lich-hen', name: 'Lịch hẹn', component: '@/pages/TH03/LichHen' },
    { path: 'danh-gia', name: 'Đánh giá', component: '@/pages/TH03/DanhGia' },
    { path: 'trang-chu', name:'Thống kê báo cáo',component: '@/pages/TH03/TrangChu' },
  ],
},
// Bài thực hành 4

    {
      path: '/quan-ly-van-bang',
      name: 'Quản lý Văn bằng',
      routes: [
        {
          path: '/quan-ly-van-bang/so-van-bang',
          name: 'Quản lý Sổ văn bằng',
          component: '@/pages/QuanLyVanBang/components/ManageSoVanBang',
        },
        {
          path: '/quan-ly-van-bang/quyet-dinh',
          name: 'Quyết định tốt nghiệp',
          component: '@/pages/QuanLyVanBang/components/ManageQuyetDinh',
        },
        {
          path: '/quan-ly-van-bang/cau-hinh',
          name: 'Cấu hình biểu mẫu',
          component: '@/pages/QuanLyVanBang/components/ManageCauHinhBieuMau',
        },
        {
          path: '/quan-ly-van-bang/thong-tin',
          name: 'Thông tin văn bằng',
          component: '@/pages/QuanLyVanBang/components/ManageThongTinVanBang',
        },
        {
          path: '/quan-ly-van-bang/tra-cuu',
          name: 'Tra cứu văn bằng',
          component: '@/pages/QuanLyVanBang/components/SearchSoVanBang',
        },
      ],
    },
// Bài thực hành 5
{
    name: 'Bài thực hành số 5',
    path: '/TH05',
    routes: [
        {
            path: '/TH05/danh-sach-clb',
            name: 'Danh sách câu lạc bộ',
            component: './TH05/DsCLB',
        },
        {
            path: '/TH05/quan-ly-don',
            name: 'Quản lý đơn đăng ký',
            component: './TH05/QuanLyDonDangKi',
        },
        {
            path: '/TH05/quan-ly-thanh-vien',
            name: 'Quản lý thành viên',
            component: './TH05/QuanLyThanhVien',
        },
        {
            path: '/TH05/bao-cao-thong-ke',
            name: 'Báo cáo và thống kê',
            component: './TH05/BaoCaoThongKe',
        }
    ],
},
// Bài thực hành 6
{
    name: 'Bài thực hành số 6',
    path: '/TH06',
    routes: [
        {
            path: '/TH06/kham-pha',
            name: 'Khám phá điểm đến',
            component: './TH06/TrangChu',
        },
        {
            path: '/TH06/tao-lich-trinh',
            name: 'Tạo lịch trình',
            component: './TH06/Planner',
        },
        {
            path: '/TH06/quan-ly-ngan-sach',
            name: 'Quản lý ngân sách',
            component: './TH06/Budget',
        },
        {
            path: '/TH06/quan-ly-diem-den',
            name: 'Quản lý điểm đến',
            component: './TH06/Admin/Destinations',
        },
        {
            path: '/TH06/thong-ke',
            name: 'Thống kê',
            component: './TH06/Admin/Dashboard',
        }
    ],
},
// Bài thực hành 7
{
  path: '/blog',
  name: 'Bài thực hành số 7 - Blog cá nhân',
  routes: [
    {
      path: '/blog/home',
      name: 'Trang chủ',
      component: './TH07/Home',
    },
    {
      path: '/blog/about',
      name: 'Giới thiệu',
      component: './TH07/About',
    },
    {
      path: '/blog/post/:slug',
      component: './TH07/PostDetail',
      hideInMenu: true, 
    },
    {
      path: '/blog/admin',
      name: 'Quản lý',
      routes: [
        {
          path: '/blog/admin/posts',
          name: 'Quản lý bài viết',
          component: './TH07/Admin/PostManager',
        },
        {
          path: '/blog/admin/tags',
          name: 'Quản lý thẻ',
          component: './TH07/Admin/TagManager',
        },
      ],
    },
  ],
},
// Bài thực hành 8
{
    path: '/th08',
    name: 'Thực hành số 8 - Ứng dụng quản lý tập luyện cá nhân',
    routes: [
      {
        path: '/th08/dashboard',
        name: 'Trang chủ',
        component: './TH08/Dashboard',
      },
      {
        path: '/th08/nhat-ky-tap-luyen',
        name: 'Nhật ký tập luyện',
        component: './TH08/NhatKyTapLuyen',
      },
      {
        path: '/th08/chi-so-suc-khoe',
        name: 'Chỉ số sức khỏe',
        component: './TH08/ChiSoSucKhoe',
      },
      {
        path: '/th08/quan-ly-muc-tieu',
        name: 'Quản lý mục tiêu',
        component: './TH08/QuanLyMucTieu', 
      },
      {
        path: '/th08/thu-vien-bai-tap',
        name: 'Thư viện bài tập',
        component: './TH08/ThuVienBaiTap',
      },
      {
        path: '/th08',
        redirect: '/th08/dashboard',
      },
    ],
  },

// Thực hành 09
{
  name: 'Thực hành 09',
  path: '/th09',
  routes: [
    {
      name: 'Dashboard',
      path: '/th09/dashboard',
      component: './TH09/Dashboard',
    },
    {
      name: 'Kanban Board',
      path: '/th09/kanban',
      component: './TH09/KanbanBoard',
    },
    {
      name: 'Danh sách Task',
      path: '/th09/list',
      component: './TH09/TaskList',
    },
  ],
},

// Bài kiểm tra giữa kỳ
{
    name: 'Kiểm tra giữa kỳ',
    path: '/KTGK',
    routes: [
        {
            path: '/KTGK/quan-ly-phong-hoc',
            name: 'Quản lý phòng học',
            component: './KTGK',
        }
    ],
},
// 
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},



	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];

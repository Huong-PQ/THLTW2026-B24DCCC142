export interface Post {
  id: number;
  slug: string;
  title: string;
  summary: string;
  content: string;
  avatar: string;
  author: string;
  createdAt: string;
  tags: string[];
  views: number;
  status: 'Draft' | 'Published';
}

// Dữ liệu mẫu bài viết
let mockPosts: Post[] = [
  {
    id: 1,
    slug: 'hoc-react-umijs-co-ban',
    title: 'Bắt đầu với React và UmiJS trong 2026',
    summary: 'Hướng dẫn cấu hình dự án chuẩn Enterprise với Umi 4.',
    content: 'Nội dung chi tiết...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Tấn', 
    createdAt: '2026-04-20',
    tags: ['React', 'UmiJS'],
    views: 150,
    status: 'Published',
  },
  {
    id: 2,
    slug: 'kinh-nghiem-lam-pm',
    title: 'Kinh nghiệm làm Project Manager',
    summary: 'Cách quản lý tiến độ, chia task WBS...',
    content: 'Nội dung chi tiết...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Admin',
    createdAt: '2026-04-21',
    tags: ['Project Management', 'Agile'],
    views: 320,
    status: 'Published',
  },
  {
    id: 3,
    slug: 'bao-mat-mitm',
    title: 'Demo tấn công MITM với Wireshark',
    summary: 'Phân tích lỗ hổng Information Integrity và cách phòng chống.',
    content: 'Sử dụng Ettercap để thực hiện ARP Poisoning...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Hương',
    createdAt: '2026-04-12',
    tags: ['Security', 'Networking'],
    views: 215,
    status: 'Published',
  },
  {
    id: 4,
    slug: 'typescript-nang-cao',
    title: '5 Mẹo TypeScript giúp code sạch hơn',
    summary: 'Sử dụng Interface, Generic và Utility Types để hạn chế lỗi runtime.',
    content: 'TypeScript đang dần trở thành tiêu chuẩn của Web Dev...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Tấn',
    createdAt: '2026-04-13',
    tags: ['TypeScript', 'React'],
    views: 410,
    status: 'Published',
  },
  {
    id: 5,
    slug: 'docker-cho-nguoi-moi',
    title: 'Docker cơ bản cho Frontend Developer',
    summary: 'Cách đóng gói ứng dụng React bằng Dockerfile siêu nhẹ.',
    content: 'Docker không chỉ dành cho Backend hay DevOps...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Admin',
    createdAt: '2026-04-14',
    tags: ['DevOps'],
    views: 89,
    status: 'Published',
  },
  {
    id: 6,
    slug: 'css-grid-vs-flexbox',
    title: 'Khi nào dùng CSS Grid, khi nào dùng Flexbox?',
    summary: 'So sánh hai hệ thống layout mạnh mẽ nhất hiện nay trong CSS.',
    content: 'Flexbox mạnh về 1 chiều, Grid mạnh về 2 chiều...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Hương',
    createdAt: '2026-04-15',
    tags: ['CSS', 'Frontend'],
    views: 560,
    status: 'Published',
  },
  {
    id: 7,
    slug: 'toi-uu-hieu-nang-nodejs',
    title: 'Tối ưu hiệu năng ứng dụng NodeJS',
    summary: 'Xử lý Event Loop bị block và tối ưu hóa bộ nhớ.',
    content: 'NodeJS chạy đơn luồng, vì vậy đừng chặn Event Loop...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Tấn',
    createdAt: '2026-04-16',
    tags: ['Backend', 'NodeJS'],
    views: 120,
    status: 'Published',
  },
  {
    id: 8,
    slug: 'git-workflow-cho-team',
    title: 'Quy trình Git chuẩn cho Team 5 người',
    summary: 'Cách sử dụng nhánh feature, develop và giải quyết conflict.',
    content: 'Đừng bao giờ commit thẳng lên nhánh main...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Admin',
    createdAt: '2026-04-17',
    tags: ['Project Management', 'Agile'],
    views: 290,
    status: 'Published',
  },
  {
    id: 9,
    slug: 'sql-vs-nosql',
    title: 'So sánh cơ sở dữ liệu SQL và NoSQL',
    summary: 'Nên chọn MySQL hay MongoDB cho dự án mới?',
    content: 'Tùy thuộc vào cấu trúc dữ liệu của bạn...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Tấn',
    createdAt: '2026-04-18',
    tags: ['Database', 'Backend'],
    views: 175,
    status: 'Published',
  },
  {
    id: 10,
    slug: 'api-voi-graphql',
    title: 'Thay thế REST API bằng GraphQL',
    summary: 'Lấy đúng những dữ liệu bạn cần, không thừa không thiếu.',
    content: 'GraphQL giải quyết bài toán over-fetching của REST...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Hương',
    createdAt: '2026-04-19',
    tags: ['Backend', 'Networking'],
    views: 310,
    status: 'Published',
  },
  {
    id: 11,
    slug: 'trien-khai-ci-cd',
    title: 'Xây dựng pipeline CI/CD với GitHub Actions',
    summary: 'Tự động hóa quy trình test và deploy ứng dụng web.',
    content: 'Cứ push code là tự động build và deploy lên server...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Admin',
    createdAt: '2026-04-20',
    tags: ['DevOps', 'Project Management'],
    views: 450,
    status: 'Published',
  },
  {
    id: 12,
    slug: 'bai-viet-nhap-test',
    title: 'Bài viết này đang viết dở (Chỉ hiện trong Admin)',
    summary: 'Bài viết dùng để test tính năng lọc trạng thái Draft.',
    content: 'Nội dung đang soạn thảo...',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    author: 'Tấn',
    createdAt: '2026-04-21',
    tags: ['React'],
    views: 0,
    status: 'Draft',
  }
];

// Dữ liệu mẫu Thẻ (Tags)
let mockTags: string[] = [
  'React', 'UmiJS', 'Project Management', 'Agile', 'Security', 
  'Networking', 'TypeScript', 'DevOps', 'CSS', 'Frontend', 'Backend', 'NodeJS', 'Database'
];

// --- API BÀI VIẾT ---
export const getPosts = async (): Promise<Post[]> => [...mockPosts];
export const getPostBySlug = async (slug: string) => mockPosts.find(p => p.slug === slug);
export const getRelatedPosts = async (currentSlug: string, tags: string[]) => mockPosts.filter(p => p.slug !== currentSlug && p.tags.some(t => tags.includes(t))).slice(0, 3);
export const increaseView = async (slug: string) => { const post = mockPosts.find(p => p.slug === slug); if (post) post.views += 1; };
export const addPost = async (newPost: Omit<Post, 'id' | 'views' | 'createdAt'>) => { mockPosts = [{ ...newPost, id: Date.now(), views: 0, createdAt: new Date().toISOString().split('T')[0] }, ...mockPosts]; };
export const updatePost = async (id: number, updatedData: Partial<Post>) => { mockPosts = mockPosts.map(p => p.id === id ? { ...p, ...updatedData } : p); };
export const deletePost = async (id: number) => { mockPosts = mockPosts.filter(p => p.id !== id); };

// --- API QUẢN LÝ THẺ (TAGS) ---
export const getTags = async (): Promise<string[]> => [...mockTags];

export const addTag = async (tag: string) => {
  if (!mockTags.includes(tag)) mockTags.push(tag);
};

export const updateTag = async (oldTag: string, newTag: string) => {
  mockTags = mockTags.map(t => t === oldTag ? newTag : t); // Sửa tên trong danh sách tag
  mockPosts = mockPosts.map(p => ({ ...p, tags: p.tags.map(t => t === oldTag ? newTag : t) })); // Sửa tên tag trong các bài viết đang dùng
};

export const deleteTag = async (tag: string) => {
  mockTags = mockTags.filter(t => t !== tag); // Xóa khỏi danh sách tag
  mockPosts = mockPosts.map(p => ({ ...p, tags: p.tags.filter(t => t !== tag) })); // Gỡ tag này khỏi tất cả bài viết
};
import request from 'umi-request';

export interface VanBang {
  id: number;
  so_vao_so: number;
  so_hieu: string;
  msv: string;
  ho_ten: string;
  ngay_sinh: string;
  nam: number;
  dynamic: Record<string, any>;
}

// 🔥 GET danh sách (PHẢI trả array)
export async function getVanBang(): Promise<VanBang[]> {
  return request('/api/vanbang');
}

// 🔥 CREATE
export async function createVanBang(data: Partial<VanBang>) {
  return request('/api/vanbang', {
    method: 'POST',
    data,
  });
}
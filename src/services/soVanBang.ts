import request from 'umi-request';
export const getSo = () => request('/api/sovanbang');
export const createSo = (data: any) =>
  request('/api/sovanbang', { method: 'POST', data });
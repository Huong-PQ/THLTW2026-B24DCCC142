import { useState, useEffect } from 'react';
import { message } from 'antd';

// Định nghĩa kiểu dữ liệu cho Task
export interface ITask {
  id: string;
  name: string;
  description: string;
  deadline: string; // Lưu dưới dạng ISO string (YYYY-MM-DD)
  priority: 'Cao' | 'Trung bình' | 'Thấp';
  status: 'Cần làm' | 'Đang làm' | 'Hoàn thành';
  tag: string;
}

export default function useTaskModel() {
  const [tasks, setTasks] = useState<ITask[]>([]);

  // 1. Load dữ liệu từ localStorage khi khởi chạy
  useEffect(() => {
    const localData = localStorage.getItem('my_tasks');
    if (localData) {
      try {
        setTasks(JSON.parse(localData));
      } catch (error) {
        console.error('Lỗi khi parse dữ liệu từ localStorage', error);
      }
    }
  }, []);

  // 2. Hàm lưu dữ liệu (vào state và localStorage đồng thời)
  const saveTasks = (newTasks: ITask[]) => {
    setTasks(newTasks);
    localStorage.setItem('my_tasks', JSON.stringify(newTasks));
  };

  // 3. Hàm Thêm Task mới
  const addTask = (newTask: Omit<ITask, 'id'>) => {
    const task: ITask = {
      ...newTask,
      id: Date.now().toString(), // Tạo ID ngẫu nhiên bằng timestamp
    };
    const newTasks = [task, ...tasks];
    saveTasks(newTasks);
    message.success('Thêm công việc thành công!');
  };

  // 4. Hàm Cập nhật Task
  const updateTask = (id: string, updatedData: Partial<ITask>) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, ...updatedData } : task
    );
    saveTasks(newTasks);
    message.success('Cập nhật công việc thành công!');
  };

  // 5. Hàm Xoá Task
  const deleteTask = (id: string) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    saveTasks(newTasks);
    message.success('Đã xoá công việc!');
  };

  // 6. Cập nhật trạng thái (Dùng cho kéo thả Kanban)
  const updateTaskStatus = (id: string, newStatus: ITask['status']) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, status: newStatus } : task
    );
    saveTasks(newTasks);
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
  };
}
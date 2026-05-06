import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag, Typography } from 'antd';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const COLUMNS = ['Cần làm', 'Đang làm', 'Hoàn thành'];

const KanbanBoard = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    const localData = localStorage.getItem('my_tasks');
    if (localData) setTasks(JSON.parse(localData));
  }, []);

  const saveToLocal = (newTasks: any[]) => {
    setTasks(newTasks);
    localStorage.setItem('my_tasks', JSON.stringify(newTasks));
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const newTasks = Array.from(tasks);
    const draggedTaskIndex = newTasks.findIndex(t => t.id === draggableId);
    
    if (draggedTaskIndex > -1) {
      newTasks[draggedTaskIndex] = {
        ...newTasks[draggedTaskIndex],
        status: destination.droppableId
      };
      saveToLocal(newTasks);
    }
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    // FIX 1: Thêm width 100% và overflowX để chống tràn layout ra ngoài sidebar
    <div style={{ padding: 24, width: '100%', overflowX: 'auto' }}>
      <Title level={3} style={{ marginBottom: 24 }}>Kanban Board</Title>
      
      <DragDropContext onDragEnd={onDragEnd}>
        {/* FIX 2: Thêm minWidth tổng và alignItems flex-start để các cột không bị bóp méo */}
        <div style={{ 
          display: 'flex', 
          gap: '24px', 
          minWidth: 1000, 
          alignItems: 'flex-start' 
        }}>
          {COLUMNS.map(columnId => (
            <div 
              key={columnId} 
              style={{ 
                flex: 1, 
                // FIX 3: Set minWidth cho từng cột để card không bị ép nhỏ lại
                minWidth: 300, 
                backgroundColor: '#f0f2f5', 
                borderRadius: 8, 
                padding: 16,
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 16, textAlign: 'center' }}>
                {columnId} ({getTasksByStatus(columnId).length})
              </div>
              
              <Droppable droppableId={columnId}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    style={{
                      flex: 1,
                      minHeight: 400, // Tăng khoảng trống để dễ kéo thả hơn
                      backgroundColor: snapshot.isDraggingOver ? '#e6f7ff' : 'transparent',
                      transition: 'background-color 0.2s ease',
                      borderRadius: 4
                    }}
                  >
                    {getTasksByStatus(columnId).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              marginBottom: 16,
                              ...provided.draggableProps.style,
                            }}
                          >
                            <Card
                              size="small"
                              title={<Text ellipsis style={{ maxWidth: 180 }}>{task.name}</Text>}
                              extra={
                                <Tag color={task.priority === 'Cao' ? 'red' : task.priority === 'Trung bình' ? 'orange' : 'green'}>
                                  {task.priority}
                                </Tag>
                              }
                              style={{
                                boxShadow: snapshot.isDragging ? '0 8px 16px rgba(0,0,0,0.1)' : '0 2px 4px rgba(0,0,0,0.05)',
                                cursor: 'grab'
                              }}
                            >
                              <div style={{ marginBottom: 8 }}>
                                <Text type="secondary" ellipsis style={{ width: '100%', display: 'block' }}>
                                  {task.description || 'Không có mô tả'}
                                </Text>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                  {task.tag && <Tag color="blue">{task.tag}</Tag>}
                                </div>
                                <Text 
                                  type={dayjs(task.deadline).isBefore(dayjs(), 'day') && task.status !== 'Hoàn thành' ? 'danger' : 'secondary'} 
                                  style={{ fontSize: 12 }}
                                >
                                  ⏳ {dayjs(task.deadline).format('DD/MM/YYYY')}
                                </Text>
                              </div>
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;
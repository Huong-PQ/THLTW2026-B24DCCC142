import React, { useState } from 'react';
import { Card, Row, Col, Input, Select, Space, Button, Tag, Modal, Form, InputNumber, Popconfirm, message } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Meta } = Card;

const ThuVienBaiTap: React.FC = () => {
  const [exercises, setExercises] = useState([
    { id: 1, name: 'Push Up', muscle: 'Chest', difficulty: 'Dễ', desc: 'Chống đẩy cơ bản', calories: 200, details: '1. Nằm sấp...\n2. Đẩy người lên...' },
    { id: 2, name: 'Pull Up', muscle: 'Back', difficulty: 'Khó', desc: 'Kéo xà đơn', calories: 300, details: '1. Nắm xà...\n2. Kéo người...' },
    { id: 3, name: 'Squat', muscle: 'Legs', difficulty: 'Trung bình', desc: 'Ngồi xổm', calories: 250, details: '1. Đứng thẳng...\n2. Hạ mông...' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [muscleFilter, setMuscleFilter] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);

  // States cho Modals
  const [isDetailVisible, setIsDetailVisible] = useState(false);
  const [activeExercise, setActiveExercise] = useState<any>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  
  const [form] = Form.useForm();

  // Lọc dữ liệu
  const filteredExercises = exercises.filter(ex => {
    const matchName = ex.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchMuscle = muscleFilter ? ex.muscle === muscleFilter : true;
    const matchDiff = difficultyFilter ? ex.difficulty === difficultyFilter : true;
    return matchName && matchMuscle && matchDiff;
  });

  const handleOpenForm = (exercise: any = null) => {
    setActiveExercise(exercise);
    if (exercise) form.setFieldsValue(exercise);
    else form.resetFields();
    setIsFormVisible(true);
  };

  const handleSaveExercise = () => {
    form.validateFields().then(values => {
      if (activeExercise) {
        setExercises(exercises.map(e => e.id === activeExercise.id ? { ...e, ...values } : e));
      } else {
        setExercises([{ id: Date.now(), ...values }, ...exercises]);
      }
      setIsFormVisible(false);
      message.success('Lưu bài tập thành công!');
    });
  };

  const difficultyColor = (diff: string) => diff === 'Dễ' ? 'green' : diff === 'Khó' ? 'red' : 'orange';

  return (
    <div style={{ padding: 24 }}>
      {/* Bộ lọc */}
      <Space style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Space>
          <Input 
            placeholder="Tìm tên bài tập..." 
            prefix={<SearchOutlined />} 
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: 200 }}
          />
          <Select placeholder="Nhóm cơ" style={{ width: 150 }} allowClear onChange={setMuscleFilter}>
            {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
          </Select>
          <Select placeholder="Mức độ" style={{ width: 120 }} allowClear onChange={setDifficultyFilter}>
            <Select.Option value="Dễ">Dễ</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Khó">Khó</Select.Option>
          </Select>
        </Space>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenForm()}>
          Thêm bài tập
        </Button>
      </Space>

      {/* Card Grid 3 cột */}
      <Row gutter={[16, 16]}>
        {filteredExercises.map(ex => (
          <Col xs={24} sm={12} md={8} key={ex.id}>
            <Card 
              hoverable
              actions={[
                <Button type="link" icon={<EditOutlined />} onClick={() => handleOpenForm(ex)}>Sửa</Button>,
                <Popconfirm title="Xóa bài tập này?" onConfirm={() => setExercises(exercises.filter(e => e.id !== ex.id))}>
                  <Button type="link" danger icon={<DeleteOutlined />}>Xóa</Button>
                </Popconfirm>
              ]}
            >
              <div onClick={() => { setActiveExercise(ex); setIsDetailVisible(true); }}>
                <Meta 
                  title={ex.name} 
                  description={ex.desc} 
                  style={{ marginBottom: 12 }}
                />
                <Space wrap>
                  <Tag color="blue">{ex.muscle}</Tag>
                  <Tag color={difficultyColor(ex.difficulty)}>{ex.difficulty}</Tag>
                  <Tag>{ex.calories} kcal/h</Tag>
                </Space>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal Chi tiết */}
      <Modal 
        title={activeExercise?.name} 
        visible={isDetailVisible} 
        onCancel={() => setIsDetailVisible(false)}
        footer={[<Button key="close" onClick={() => setIsDetailVisible(false)}>Đóng</Button>]}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <div><strong>Nhóm cơ: </strong> <Tag color="blue">{activeExercise?.muscle}</Tag></div>
          <div><strong>Độ khó: </strong> <Tag color={difficultyColor(activeExercise?.difficulty || '')}>{activeExercise?.difficulty}</Tag></div>
          <div><strong>Lượng Calo đốt trung bình: </strong> {activeExercise?.calories} kcal/h</div>
          <div><strong>Hướng dẫn thực hiện:</strong></div>
          <div style={{ whiteSpace: 'pre-line', background: '#f5f5f5', padding: 12, borderRadius: 8 }}>
            {activeExercise?.details}
          </div>
        </Space>
      </Modal>

      {/* Modal Form Thêm/Sửa */}
      <Modal
        title={activeExercise ? "Sửa bài tập" : "Thêm bài tập mới"}
        visible={isFormVisible}
        onOk={handleSaveExercise}
        onCancel={() => setIsFormVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="muscle" label="Nhóm cơ" rules={[{ required: true }]}>
                <Select>
                  {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true }]}>
                <Select>
                  <Select.Option value="Dễ">Dễ</Select.Option>
                  <Select.Option value="Trung bình">Trung bình</Select.Option>
                  <Select.Option value="Khó">Khó</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="calories" label="Calo đốt (kcal/giờ)" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="desc" label="Mô tả ngắn">
            <Input />
          </Form.Item>
          <Form.Item name="details" label="Hướng dẫn chi tiết (xuống dòng để chia bước)">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ThuVienBaiTap;
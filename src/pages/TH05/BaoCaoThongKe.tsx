import React, { useMemo } from 'react';
import { Card, Row, Col, Statistic, Divider, Space, Typography, Empty } from 'antd';
import { 
  TeamOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined,
  BarChartOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import Chart from 'react-apexcharts';
import { useModel } from 'umi';

const { Text, Title } = Typography;

interface AppItem {
  id: string | number;
  clubId: string | number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface ClubItem {
  id: string | number;
  name: string;
}

interface SeriesDataNode {
  pending: number;
  approved: number;
  rejected: number;
}

const RegistrationDashboard: React.FC = () => {
  const modelData = useModel('clubs' as any);
  const apps = (modelData?.apps || []) as AppItem[];
  const clubs = (modelData?.clubs || []) as ClubItem[];

  const stats = useMemo(() => {
    return {
      totalClubs: clubs.length,
      pending: apps.filter((a) => a.status === 'Pending').length,
      approved: apps.filter((a) => a.status === 'Approved').length,
      rejected: apps.filter((a) => a.status === 'Rejected').length,
    };
  }, [apps, clubs]);

  const chartData = useMemo(() => {
    const categories = clubs.map((c) => c.name);
    
    const seriesData: SeriesDataNode[] = clubs.map((club) => {
      const clubApps = apps.filter((app) => String(app.clubId) === String(club.id));
      return {
        pending: clubApps.filter((a) => a.status === 'Pending').length,
        approved: clubApps.filter((a) => a.status === 'Approved').length,
        rejected: clubApps.filter((a) => a.status === 'Rejected').length,
      };
    });

    return {
      categories,
      series: [
        { name: 'Đang chờ duyệt', data: seriesData.map((d) => d.pending) },
        { name: 'Đã chấp thuận', data: seriesData.map((d) => d.approved) },
        { name: 'Đã từ chối', data: seriesData.map((d) => d.rejected) },
      ]
    };
  }, [apps, clubs]);

  const chartOptions: any = {
    chart: { 
      type: 'bar',
      toolbar: { show: false },
      fontFamily: 'Inter, system-ui, sans-serif',
      animations: { enabled: true, easing: 'easeinout', speed: 800 }
    },
    plotOptions: {
      bar: { 
        horizontal: false, 
        columnWidth: '55%', 
        borderRadius: 6,
        dataLabels: { position: 'top' }
      },
    },
    dataLabels: { enabled: false },
    xaxis: { 
      categories: chartData.categories,
      axisBorder: { show: false },
      labels: { style: { colors: '#8c8c8c' } }
    },
    yaxis: { 
      title: { text: 'Số lượng đơn (tờ)', style: { color: '#8c8c8c', fontWeight: 500 } } 
    },
    colors: ['#faad14', '#52c41a', '#ff4d4f'], 
    tooltip: {
      shared: true,
      intersect: false,
      y: { formatter: (val: number) => `${val} đơn đăng ký` }
    },
    legend: { position: 'top', horizontalAlign: 'right', fontWeight: 600 },
    grid: { borderColor: '#f1f1f1' }
  };

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ marginBottom: 8 }}>
          <BarChartOutlined style={{ marginRight: 12, color: '#1890ff' }} />
          Trung tâm Phân tích Dữ liệu CLB
        </Title>
        <Text type="secondary" style={{ fontSize: '16px' }}>
          Hệ thống giám sát trạng thái đăng ký thành viên thời gian thực
        </Text>
      </div>

      {/* Stats Cards */}
      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} hoverable style={{ borderRadius: '12px' }}>
            <Statistic 
              title={<Text strong type="secondary">Tổng Câu lạc bộ</Text>} 
              value={stats.totalClubs} 
              prefix={<TeamOutlined style={{ background: '#e6f7ff', padding: '8px', borderRadius: '50%', color: '#1890ff' }} />} 
              valueStyle={{ color: '#1890ff', fontWeight: 800 }} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} hoverable style={{ borderRadius: '12px' }}>
            <Statistic 
              title={<Text strong type="secondary">Đơn đang chờ</Text>} 
              value={stats.pending} 
              prefix={<ClockCircleOutlined style={{ background: '#fffbe6', padding: '8px', borderRadius: '50%', color: '#faad14' }} />} 
              valueStyle={{ color: '#faad14', fontWeight: 800 }} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} hoverable style={{ borderRadius: '12px' }}>
            <Statistic 
              title={<Text strong type="secondary">Đơn đã duyệt</Text>} 
              value={stats.approved} 
              prefix={<CheckCircleOutlined style={{ background: '#f6ffed', padding: '8px', borderRadius: '50%', color: '#52c41a' }} />} 
              valueStyle={{ color: '#52c41a', fontWeight: 800 }} 
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} hoverable style={{ borderRadius: '12px' }}>
            <Statistic 
              title={<Text strong type="secondary">Đơn bị từ chối</Text>} 
              value={stats.rejected} 
              prefix={<CloseCircleOutlined style={{ background: '#fff1f0', padding: '8px', borderRadius: '50%', color: '#ff4d4f' }} />} 
              valueStyle={{ color: '#ff4d4f', fontWeight: 800 }} 
            />
          </Card>
        </Col>
      </Row>

      {/* Main Chart Card */}
      <Card 
        title={
          <Space>
            <BarChartOutlined style={{ color: '#1890ff' }} />
            <span style={{ fontWeight: 700 }}>So sánh hiệu suất đăng ký giữa các đơn vị</span>
          </Space>
        } 
        extra={
          <Space>
            <InfoCircleOutlined style={{ color: '#bfbfbf' }} />
            <Text type="secondary" size="small">Dữ liệu tổng hợp theo tháng</Text>
          </Space>
        }
        bordered={false} 
        style={{ marginTop: 24, borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
      >
        {clubs.length > 0 ? (
          <Chart options={chartOptions} series={chartData.series} type="bar" height={420} />
        ) : (
          <Empty description="Không có dữ liệu câu lạc bộ để hiển thị biểu đồ" />
        )}
      </Card>
    </div>
  );
};

export default RegistrationDashboard;
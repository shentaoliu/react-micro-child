import React from 'react';
import { Typography, Space } from 'antd';

const { Title, Text } = Typography;

const Home: React.FC = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
      <Title level={4}>Home Page</Title>
      <Text>Welcome to the MicroApp Child Home Route!</Text>
    </Space>
  );
};

export default Home;

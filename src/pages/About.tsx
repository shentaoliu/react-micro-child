import React from 'react';
import { Typography, Space } from 'antd';

const { Title, Text } = Typography;

const About: React.FC = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
      <Title level={4}>About Page</Title>
      <Text>This is the About Route in MicroApp Child.</Text>
    </Space>
  );
};

export default About;

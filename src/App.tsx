import React from "react";
import { Button, Card, Typography, Space } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch, increment, decrement } from "./store";

const { Title, Text } = Typography;

const App: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ padding: "24px" }}>
      <Card
        title="React MicroApp Child"
        style={{ width: 600, margin: "0 auto", backgroundColor: "pink" }}
      >
        <Space
          direction="vertical"
          size="large"
          style={{ width: "100%", textAlign: "center" }}
        >
          <Title level={3}>MicroApp Sub-application</Title>
          <Text>This is a child application running on port 3000</Text>
          <Text type="secondary">
            Tech Stack: React + Redux + TypeScript + Ant Design + Webpack
          </Text>

          <div style={{ margin: "20px 0" }}>
            <Title level={2}>Count: {count}</Title>
            <Space>
              <Button type="primary" onClick={() => dispatch(increment())}>
                Increment
              </Button>
              <Button danger onClick={() => dispatch(decrement())}>
                Decrement
              </Button>
            </Space>
          </div>

          {window.__MICRO_APP_ENVIRONMENT__ && (
            <div
              style={{
                marginTop: "20px",
                padding: "10px",
                background: "#f6ffed",
                border: "1px solid #b7eb8f",
                borderRadius: "4px",
              }}
            >
              <Text type="success" strong>
                Running inside MicroApp environment!
              </Text>
            </div>
          )}
        </Space>
      </Card>
    </div>
  );
};

export default App;

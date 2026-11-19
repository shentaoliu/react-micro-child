import React from "react";
import { Button, Card, Typography, Space, Menu } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, useRoutes, Link, useLocation } from "react-router-dom";
import { RootState, AppDispatch, increment, decrement } from "./store";
import routes from "./router";

const { Title, Text } = Typography;

const AppContent: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const routeElement = useRoutes(routes);

  return (
    <div style={{ padding: "24px" }}>
      <Card
        title="子应用"
        style={{ width: "100%", maxWidth: 600, margin: "0 auto" }}
      >
        <Space
          direction="vertical"
          size="large"
          style={{ width: "100%", textAlign: "center" }}
        >
          <Title level={3}>子应用 Sub-application</Title>
          <Text>This is a child application running on port 3000</Text>
          <Text type="secondary">
            Tech Stack: React + Redux + TypeScript + Ant Design + Webpack
          </Text>

          <Menu
            selectedKeys={[location.pathname]}
            mode="horizontal"
            style={{ justifyContent: "center" }}
            items={[
              {
                key: "/",
                label: <Link to="/">Home</Link>,
              },
              {
                key: "/about",
                label: <Link to="/about">About</Link>,
              },
            ]}
          />

          <div
            style={{
              margin: "20px 0",
              padding: "20px",
              border: "1px dashed var(--border)",
              borderRadius: "4px",
            }}
          >
            {routeElement}
          </div>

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
                background: "var(--bg)",
                border: "1px solid var(--border)",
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

const App: React.FC = () => {
  // 如果在微前端环境，使用主应用下发的 baseroute，否则使用 '/'
  const basename = window.__MICRO_APP_ENVIRONMENT__
    ? window.__MICRO_APP_BASE_ROUTE__
    : "/";

  return (
    <BrowserRouter basename={basename}>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;

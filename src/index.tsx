import "./public-path";
import React from "react";
import { createRoot, Root } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import App from "./App";
import "antd/dist/reset.css"; // Ant Design 5.x css reset

let root: Root | null = null;

function render() {
  const container = document.getElementById("root");
  if (container) {
    root = createRoot(container);
    root.render(
      <React.StrictMode>
        <Provider store={store}>
          <App />
        </Provider>
      </React.StrictMode>,
    );
  }
}

// 将渲染推迟到微前端环境准备好，如果在微前端环境下的话
// micro-app 中，默认情况下子应用直接执行，不需要导出 mount 和 unmount 除非使用了 umd 模式
// 这里兼容 umd 模式
window.mount = () => {
  render();
};

window.unmount = () => {
  if (root) {
    root.unmount();
    root = null;
  }
};

// 如果不在微前端环境下，或者未使用 umd 模式，则直接执行渲染
if (!window.__MICRO_APP_ENVIRONMENT__) {
  render();
} else {
  // 如果是 micro-app 环境且非 umd 模式（默认模式），由于代码直接执行，也需要触发渲染
  // 判断是否有 window.mount 且我们没有被包裹，其实通常建议直接 render()
  // 但为了安全起见，通常可以直接 render()
  // 如果采用默认模式（非umd），则需要直接渲染
  // 注意：在 micro-app 默认模式下，代码会包裹在一个自执行函数中，依然会立即执行
  render();
}

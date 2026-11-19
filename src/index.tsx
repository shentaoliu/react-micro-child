import { SkinProvider } from "./theme";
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
    // 防止因为任何原因导致的重复创建
    if (root) {
      root.unmount();
      root = null;
    }
    root = createRoot(container);
    root.render(
      // 在应用根部提供主题，路由切换不会销毁主题状态。
    <SkinProvider><Provider store={store}>
        <App />
      </Provider></SkinProvider>,
    );
  }
}

render();

// ---------- 重点：监听 MicroApp 的卸载事件 ----------
// 监听卸载操作，销毁 React 18 的 root 实例
window.addEventListener("unmount", function () {
  if (root) {
    root.unmount();
    root = null;
  }
});

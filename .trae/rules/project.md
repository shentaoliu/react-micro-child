---
alwaysApply: true
---

# React 子应用开发约定

- 默认用中文说明结果，代码命名和格式沿用相关文件。
- 修改前检查 Git 状态和相关 diff，保留用户已有的暂存、未暂存和未跟踪内容，不自动提交或回退。
- 只要求分析、规划或审查时不编辑代码；要求实现时完成范围内的修改和验证，不重复索要例行确认。
- 当前项目使用 React 18、TypeScript、Redux Toolkit、Ant Design 5、React Router 和 Webpack。版本以本项目 package.json、锁文件和安装包为准，不套用主应用 React 19、Ant Design 6 或 Vite 的 API 与配置。
- 保留独立运行与 micro-app 嵌入运行两种能力。基座注入的 window.microApp 和环境变量在独立运行时可能不存在；访问前确认运行环境。
- 路由从 src/router.tsx 和 src/App.tsx 调查；basename 与基座实际路由模式协调，不硬编码基座路由来修复局部问题。
- 跨应用主题沿用 src/theme.tsx 的 SkinProvider、platformTheme 数据及 CSS 变量。嵌入时读取基座有效配置，独立时允许缓存或默认值；校验外部输入并清理本实例订阅。
- 复用现有组件、store 和主题机制。不要默认安装 micro-app 到子应用、升级依赖、关闭沙箱或重构无关模块。
- 使用明确类型，不新增宽泛 any 或关闭检查来隐藏错误；已有类型缺陷仅在任务相关时修复。
- package.json 当前提供 start、build；执行前重新确认脚本。Webpack 使用 babel-loader，打包成功不代表 TypeScript 类型检查通过；按相关 tsconfig 和实际工具选择检查，不编造 lint/test 命令。
- 单独打开本项目时，主应用代码和规则不一定可读。跨项目问题明确区分已证实的子应用事实与待基座核实的信息，不擅自修改外部项目。
- 交付说明修改、检查结果和未验证项。区分工具实测、用户报告和静态推断，不把构建成功当作双模式运行验收通过。

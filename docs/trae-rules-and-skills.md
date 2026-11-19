# 子应用 TRAE 配置使用

## 文件职责

- `.trae/rules/project.md`：当前项目始终生效的开发约定。
- `.trae/skills/micro-app-child-maintenance/SKILL.md`：子应用双模式适配与排查流程。
- 技能的 `references/acceptance.md`：按需使用的验收清单。

这些文件自包含，不依赖主应用规则或 Skill。未改动业务代码和全局设置。

## 确认识别

单独打开 react-micro-child 根目录，确认目录可信。在 TRAE 设置的规则页面确认 project.md 为始终生效；在技能页面确认 micro-app-child-maintenance 存在且已启用。界面名称以安装版本为准。

未显示时检查项目根目录，重新打开项目或重载窗口；仍未发现时使用当前版本的本地 Skill 导入入口，避免重复创建同名项。

## 只读试用

新建 Chat 对话，发送：

```text
请使用 micro-app-child-maintenance 技能，
只读检查当前子应用的独立运行与嵌入运行兼容性。
不要修改文件。读取技能及验收清单，说明实际读取的路径，
依据源码列出风险和待验证场景。
无法访问基座时明确标注，不猜测基座配置。
```

展开可用的读取记录，确认实际读取 Skill 和引用文件；不能只依据模型自称“已加载”。点名调用通过后，可再不点名描述同类任务，观察自动发现是否有效。必要时手动引用 Skill 文件作为上下文，但这不证明自动发现已成功。

项目规则通常无需每轮 @；Skill 按任务相关性加载，也可以明确点名。普通页面任务不必强行调用此 Skill。

确认方案后切 Agent，例如：

```text
使用 micro-app-child-maintenance 技能，
修复刚才确认的子应用问题，保留已有修改。
完成相关检查；缺少基座条件的验证项单独列出。
```

文件格式经过本地检查，但尚未在 TRAE 3.6.13 实测发现与加载。初版流程需要根据真实验收结果逐步完善。

格式依据：[TRAE 规则](https://docs.trae.cn/ide_rules)、[TRAE 技能](https://docs.trae.cn/ide_skills)。

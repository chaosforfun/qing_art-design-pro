## 代码规范

- 注意项目中的 eslint 规范， 遵循 eslint 规范， 避免使用 eslint 规范之外的代码。
- 注意项目中prettier 规范， 遵循 prettier 规范， 避免使用 prettier 规范之外的代码。
- 修改后验证代码是否符合规范。

## 主题

- 当前项目支持动态切换主题主题文件：`src/assets/styles/custom/theme.scss`
- 所有的样式修改尽量在主题文件中有对应的变量修改，避免直接修改样式。所有的主题变量都要添加注释，说明变量的作用。
- 修改 Tailwind 样式：通过在 `:root` 中重新定义对应的 CSS 变量（如 `--art-gray-*`）可以全局覆盖 Tailwind 颜色类的颜色值。

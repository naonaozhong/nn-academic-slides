# nn Academic

可复用的学术演示设计：Slidev 主题、统一设计规范、一个完整示例及配套 agent skill。采用衬线排版、近白几何背景、原始 nnLab Logo、深蓝／金色层次；封面仅保留纵向个人信息形式。

## 在本仓库预览

需要 Node.js ≥22.12、pnpm；已验证 Slidev 53.2.1。字体本地打包，首次安装依赖和 Chromium 需要网络。

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run dev
```

入口是 [example.md](example.md)，包含全部八个布局：封面、目录／章节过渡、通栏正文、左文右图、数学、结果／流程、总结文献、致谢。示例科研图由简单解析公式生成，不依赖 Python、外部图床或原始设计材料。

```bash
pnpm run build
pnpm run screenshot
pnpm run export
```

输出为 `dist/`、`exports/example/` 的高清 PNG 和 `exports/example.pdf`。这些产物不提交。需要检查时保持预览服务运行，在另一终端执行：

```bash
pnpm run check
```

其他端口：`pnpm run check -- http://127.0.0.1:3034`。脚本检查实际内容边界、字体与图片、页眉页脚、导航、数学和导出状态，报告写入 `exports/validation.json`。固定画布仍需人工逐页检查断行、图轴、图注与人像裁切。

## 从 GitHub 安装到新演示文稿

本仓库尚未配置 GitHub remote。将下面的 `OWNER/REPO` 换成实际仓库，`TAG` 换成已有 tag 或 commit。默认分支可用 `github:OWNER/REPO`；长期复用建议固定版本。无需发布 npm 包。

```bash
mkdir my-talk
cd my-talk
printf '{"private":true,"type":"module"}\n' > package.json
pnpm add -D @slidev/cli@53.2.1 playwright-chromium@1.65.2
pnpm add 'slidev-theme-nn-slides@github:OWNER/REPO#TAG'
pnpm exec playwright install chromium
cp node_modules/slidev-theme-nn-slides/example.md slides.md
cp -R node_modules/slidev-theme-nn-slides/examples ./examples
sed -i 's|^theme: \./$|theme: nn-slides|' slides.md
pnpm exec slidev slides.md
```

这是完整示例的快速起点。新研究内容写在 `slides.md`，研究素材放在演示项目中；主题提供外观、布局与组件。`theme: nn-slides` 等价于完整包名 `slidev-theme-nn-slides`；直接克隆仓库也可用 `theme: ../nn-academic-theme`。参见 [Slidev 的主题使用说明](https://sli.dev/guide/theme-addon)。

```bash
pnpm exec slidev build slides.md
pnpm exec slidev export slides.md --format png --scale 3 --output exports/talk
pnpm exec slidev export slides.md --output exports/talk.pdf
node node_modules/slidev-theme-nn-slides/scripts/check_slides.mjs http://127.0.0.1:3030
```

本地离线搬运可在主题仓库运行 `pnpm pack --out /tmp/nn-academic.tgz`，再在新项目中用 `pnpm add /tmp/nn-academic.tgz` 替代 GitHub 安装命令。消费者应使用自己的依赖目录，不与主题开发仓库共享 `node_modules`。

## 使用和自定义

唯一设计与 API 说明是 [DESIGN.md](DESIGN.md)。各布局的实际 props／插槽定义位于 `layouts/`，组件定义位于 `components/`；这些源文件无需预编译，Slidev 使用时会编译。组织方式遵循 [官方主题规范](https://sli.dev/guide/write-theme)。

- 文稿的全局 `sections` 同时驱动目录、章节过渡与正文 Footer；每张正文指定 `section`。
- `nn-outline` 通过 `activeSection`、`showQuestion: true` 显示章节问题，不另建过渡页布局。
- 封面通过 Frontmatter 修改标题、姓名与机构，通过 `hero` URL 或 `hero` 插槽提供科研主视觉。主题不内置某一研究的主视觉。
- 全局参数在 `styles/tokens.css`；某页的特殊排版使用局部 CSS，消费者也可在自己的 `style.css` 覆盖 Token。
- 科研图、真实人像与机构 Logo 归属演示项目；以模块导入或 `public/` 路径使用，避免绝对磁盘路径。
- 本地 STIX Two Text 字体随依赖迁移。中文文稿使用目标环境的中文衬线后备字体，需在目标环境检查。

## Agent skill

[skills/nn-academic-slides/SKILL.md](skills/nn-academic-slides/SKILL.md) 面向新 Codex／Claude Code 会话，按需读取本仓库 README、DESIGN 与实际公共 API，不依赖历史对话。skill 同时包含在主题包内。

可将 `skills/nn-academic-slides` 复制到自己使用的 agent 的 skill 目录；也可以直接在新会话中使用以下最小 Prompt，无需全局安装：

```text
使用 nn Academic 制作学术 Slides。
主题仓库：https://github.com/OWNER/REPO（固定到 TAG 或 commit）。
先读取 skills/nn-academic-slides/SKILL.md、README.md、DESIGN.md，
再根据我提供的研究材料制作。沿用已有布局，实际渲染并检查后导出 PNG 和 PDF。
研究材料：[在这里提供内容、数据、引用与目标听众]
```

在已有演示项目中，skill 位置是 `node_modules/slidev-theme-nn-slides/skills/nn-academic-slides/SKILL.md`。它会指导 agent 从安装包中找到对应文档与实现。

## GitHub 应包含什么

```text
assets/        原始 Logo、几何背景、通用卡通头像及来源说明
components/    可复用 Vue 组件
layouts/       八个 nn- 布局
styles/        集中 Token 与按用途拆分的样式
utils/         分栏、章节、来源标记及类型
examples/      一个示例的图形函数、流程组件、文献与独立 hero SVG
skills/        nn-academic-slides
scripts/       一个通用浏览器检查入口
example.md     唯一完整示例
README.md      安装与工作流程
DESIGN.md      设计知识与公共 API
AGENTS.md      仓库内 agent 入口
package.json   Slidev 元数据、依赖与打包白名单
pnpm-lock.yaml / pnpm-workspace.yaml / .gitignore
```

`.gitignore` 排除 `materials/`、`.local/`、`Summary/`、`exports/`、私有研究目录、构建与缓存。原始设计材料保留本地；旧示例、生成数据与历史文档存放于 `.local/design-history/`。只有三个通用运行时图像资产，研究图和主视觉不在运行时资产中。旧的 cover／intro 起始模板、旧样式、无实际用途的 Shiki 配置与 Python 生成入口已移出公共仓库。

GitHub remote 设置后，检查 `git status --short` 即可确认待提交内容。本次整理不创建提交、tag 或远程发布。
